// Server-only encryption helpers (Web Crypto: works in the Worker runtime).
// One PBKDF2 derivation per operation yields 512 bits:
//   bits[0..32)  -> password verifier (stored as SHA-256 digest)
//   bits[32..64) -> content key material, mixed with the server key via HKDF -> AES-256-GCM
import { timingSafeEqual } from "node:crypto";

const enc = new TextEncoder();
const ITERATIONS = 100_000;
const bs = (u: Uint8Array) => u as unknown as BufferSource;

export const toB64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64");
export const fromB64 = (s: string) => new Uint8Array(Buffer.from(s, "base64"));

export function randomBytes(n: number) {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return b;
}

export function newSecretId() {
  return Buffer.from(randomBytes(16)).toString("base64url");
}

function serverKey() {
  const k = process.env["MESSAGE_ENCRYPTION_KEY"];
  if (!k || k.length < 32) throw new Error("Encryption key is not configured");
  return enc.encode(k);
}

async function derive(password: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = new Uint8Array(
    await crypto.subtle.deriveBits(
      { name: "PBKDF2", hash: "SHA-256", salt: bs(salt), iterations: ITERATIONS },
      base,
      512,
    ),
  );
  const verifier = new Uint8Array(await crypto.subtle.digest("SHA-256", bs(bits.slice(0, 32))));
  return { verifier, keyMaterial: bits.slice(32, 64) };
}

async function contentKey(keyMaterial: Uint8Array, keySalt: Uint8Array) {
  const sk = serverKey();
  const ikm = new Uint8Array(keyMaterial.length + sk.length);
  ikm.set(keyMaterial);
  ikm.set(sk, keyMaterial.length);
  const hk = await crypto.subtle.importKey("raw", bs(ikm), "HKDF", false, ["deriveKey"]);
  return crypto.subtle.deriveKey(
    { name: "HKDF", hash: "SHA-256", salt: bs(keySalt), info: enc.encode("softrix-content-v1") },
    hk,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function sealSecret(password: string, plaintext: Uint8Array) {
  const passwordSalt = randomBytes(16);
  const keySalt = randomBytes(16);
  const iv = randomBytes(12);
  const { verifier, keyMaterial } = await derive(password, passwordSalt);
  const key = await contentKey(keyMaterial, keySalt);
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt({ name: "AES-GCM", iv: bs(iv) }, key, bs(plaintext)),
  );
  return {
    ciphertext,
    iv: toB64(iv),
    keySalt: toB64(keySalt),
    passwordSalt: toB64(passwordSalt),
    passwordHash: toB64(verifier),
  };
}

/** Verifies the password; returns a decrypt function only when it matches. */
export async function openSecret(
  password: string,
  rec: { passwordSalt: string; passwordHash: string; keySalt: string; iv: string },
) {
  const { verifier, keyMaterial } = await derive(password, fromB64(rec.passwordSalt));
  const expected = fromB64(rec.passwordHash);
  if (expected.length !== verifier.length || !timingSafeEqual(expected, verifier)) return null;
  const key = await contentKey(keyMaterial, fromB64(rec.keySalt));
  const iv = fromB64(rec.iv);
  return async (ciphertext: Uint8Array) =>
    new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: bs(iv) }, key, bs(ciphertext)));
}

export async function visitorKey(ip: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    bs(new Uint8Array([...enc.encode("rl:"), ...serverKey(), ...enc.encode(ip)])),
  );
  return Buffer.from(digest).toString("base64url").slice(0, 32);
}
