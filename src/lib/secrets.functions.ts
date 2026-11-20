import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import {
  EXPIRY_VALUES,
  MAX_AUDIO_BYTES,
  MAX_HINT_LENGTH,
  MAX_PASSWORD_LENGTH,
  MAX_TEXT_LENGTH,
  MIN_PASSWORD_LENGTH,
  RATE_LIMITS,
  attemptsRemaining,
  computeExpiresAt,
  isExpired,
} from "./secret-rules";

const BUCKET = "voice-secrets";
const idSchema = z.string().regex(/^[A-Za-z0-9_-]{16,40}$/);

async function admin() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function allow(action: keyof typeof RATE_LIMITS) {
  const { visitorKey } = await import("./crypto.server");
  const ip =
    getRequestHeader("cf-connecting-ip") ??
    getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ??
    getRequestHeader("x-real-ip") ??
    "unknown";
  const key = await visitorKey(ip);
  const { limit, windowSeconds } = RATE_LIMITS[action];
  const db = await admin();
  const { data, error } = await db.rpc("hit_rate_limit", {
    _key: key,
    _action: action,
    _limit: limit,
    _window_seconds: windowSeconds,
  });
  if (error) {
    console.error("rate limit check failed", error);
    return true; // fail open on infrastructure error rather than lock everyone out
  }
  return data === true;
}

async function destroy(id: string, storagePath: string | null) {
  const db = await admin();
  if (storagePath) await db.storage.from(BUCKET).remove([storagePath]);
  await db
    .from("secret_messages")
    .update({ ciphertext: null, storage_path: null, destroyed: true })
    .eq("id", id);
}

const createSchema = z
  .object({
    kind: z.enum(["text", "voice"]),
    text: z.string().max(MAX_TEXT_LENGTH).optional(),
    audioBase64: z.string().max(Math.ceil((MAX_AUDIO_BYTES * 4) / 3) + 16).optional(),
    mimeType: z
      .string()
      .max(100)
      .regex(/^audio\/[a-z0-9.+-]+(;.*)?$/i)
      .optional(),
    password: z.string().min(MIN_PASSWORD_LENGTH).max(MAX_PASSWORD_LENGTH),
    hint: z.string().trim().max(MAX_HINT_LENGTH).optional(),
    expiresIn: z.enum(EXPIRY_VALUES),
    maxAttempts: z.union([z.literal(0), z.literal(3), z.literal(5), z.literal(10)]),
  })
  .superRefine((v, ctx) => {
    if (v.kind === "text" && !v.text?.trim())
      ctx.addIssue({ code: "custom", message: "Message cannot be empty", path: ["text"] });
    if (v.kind === "voice" && (!v.audioBase64 || !v.mimeType))
      ctx.addIssue({ code: "custom", message: "Voice message is missing", path: ["audioBase64"] });
    if (v.hint && v.hint.toLowerCase().includes(v.password.toLowerCase()))
      ctx.addIssue({ code: "custom", message: "Hint must not contain the password", path: ["hint"] });
  });

export type CreateSecretInput = z.infer<typeof createSchema>;

export const createSecret = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => createSchema.parse(d))
  .handler(async ({ data }) => {
    if (!(await allow("create"))) {
      return { ok: false as const, error: "Too many secrets created. Please try again in a while." };
    }
    const { sealSecret, newSecretId, toB64, fromB64 } = await import("./crypto.server");
    const db = await admin();
    const id = newSecretId();

    let plaintext: Uint8Array;
    if (data.kind === "text") {
      plaintext = new TextEncoder().encode(data.text!);
    } else {
      plaintext = fromB64(data.audioBase64!);
      if (plaintext.length === 0 || plaintext.length > MAX_AUDIO_BYTES) {
        return { ok: false as const, error: "Voice message must be under 10 MB." };
      }
    }

    const sealed = await sealSecret(data.password, plaintext);
    let storagePath: string | null = null;
    if (data.kind === "voice") {
      storagePath = `${id}.bin`;
      const { error } = await db.storage
        .from(BUCKET)
        .upload(storagePath, sealed.ciphertext, { contentType: "application/octet-stream" });
      if (error) {
        console.error("voice upload failed", error);
        return { ok: false as const, error: "Could not store the voice message. Try again." };
      }
    }

    const expiresAt = computeExpiresAt(data.expiresIn);
    const { error } = await db.from("secret_messages").insert({
      id,
      kind: data.kind,
      ciphertext: data.kind === "text" ? toB64(sealed.ciphertext) : null,
      iv: sealed.iv,
      key_salt: sealed.keySalt,
      password_hash: sealed.passwordHash,
      password_salt: sealed.passwordSalt,
      hint: data.hint || null,
      storage_path: storagePath,
      mime_type: data.kind === "voice" ? (data.mimeType!.split(";")[0] ?? null) : null,
      expires_at: expiresAt?.toISOString() ?? null,
      max_attempts: data.maxAttempts || null,
    });
    if (error) {
      console.error("insert failed", error);
      if (storagePath) await db.storage.from(BUCKET).remove([storagePath]);
      return { ok: false as const, error: "Could not create your secret. Try again." };
    }
    return { ok: true as const, id };
  });

export type SecretMeta =
  | { status: "not_found" }
  | {
      status: "available" | "expired" | "locked";
      kind: "text" | "voice";
      hint: string | null;
      expiresAt: string | null;
      maxAttempts: number | null;
      attemptsRemaining: number | null;
      createdAt: string;
    };

export const getSecretMeta = createServerFn({ method: "GET" })
  .inputValidator((d: { id: string }) => ({ id: idSchema.parse(d.id) }))
  .handler(async ({ data }): Promise<SecretMeta> => {
    const db = await admin();
    const { data: row } = await db
      .from("secret_messages")
      .select("id, kind, hint, expires_at, max_attempts, attempts_used, destroyed, created_at")
      .eq("id", data.id)
      .maybeSingle();
    if (!row) return { status: "not_found" };
    const remaining = attemptsRemaining(row.max_attempts, row.attempts_used);
    const status = isExpired(row.expires_at)
      ? "expired"
      : row.destroyed || remaining === 0
        ? "locked"
        : "available";
    return {
      status,
      kind: row.kind as "text" | "voice",
      hint: status === "available" ? row.hint : null,
      expiresAt: row.expires_at,
      maxAttempts: row.max_attempts,
      attemptsRemaining: remaining,
      createdAt: row.created_at,
    };
  });

export type UnlockResult =
  | { status: "not_found" | "expired" | "locked" | "rate_limited" }
  | { status: "wrong_password"; attemptsRemaining: number | null; nowLocked: boolean }
  | { status: "ok"; kind: "text"; text: string }
  | { status: "ok"; kind: "voice"; audioBase64: string; mimeType: string };

export const unlockSecret = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ id: idSchema, password: z.string().min(1).max(MAX_PASSWORD_LENGTH) }).parse(d),
  )
  .handler(async ({ data }): Promise<UnlockResult> => {
    if (!(await allow("unlock"))) return { status: "rate_limited" };
    const db = await admin();
    const { data: row } = await db
      .from("secret_messages")
      .select("*")
      .eq("id", data.id)
      .maybeSingle();
    if (!row) return { status: "not_found" };
    if (isExpired(row.expires_at)) {
      if (!row.destroyed) await destroy(row.id, row.storage_path);
      return { status: "expired" };
    }
    if (row.destroyed || attemptsRemaining(row.max_attempts, row.attempts_used) === 0) {
      return { status: "locked" };
    }

    const { openSecret, fromB64, toB64 } = await import("./crypto.server");
    const decrypt = await openSecret(data.password, {
      passwordSalt: row.password_salt,
      passwordHash: row.password_hash,
      keySalt: row.key_salt,
      iv: row.iv,
    });

    if (!decrypt) {
      const { data: used } = await db.rpc("register_failed_attempt", { _id: row.id });
      const remaining = attemptsRemaining(row.max_attempts, used ?? row.attempts_used + 1);
      const nowLocked = remaining === 0;
      if (nowLocked) await destroy(row.id, row.storage_path);
      return { status: "wrong_password", attemptsRemaining: remaining, nowLocked };
    }

    try {
      if (row.kind === "text") {
        const plain = await decrypt(fromB64(row.ciphertext ?? ""));
        return { status: "ok", kind: "text", text: new TextDecoder().decode(plain) };
      }
      const { data: blob, error } = await db.storage.from(BUCKET).download(row.storage_path!);
      if (error || !blob) throw error ?? new Error("missing audio");
      const plain = await decrypt(new Uint8Array(await blob.arrayBuffer()));
      return {
        status: "ok",
        kind: "voice",
        audioBase64: toB64(plain),
        mimeType: row.mime_type ?? "audio/webm",
      };
    } catch (e) {
      console.error("decrypt failed", e);
      throw new Error("This secret could not be opened.");
    }
  });
