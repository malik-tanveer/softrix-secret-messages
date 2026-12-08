import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AudioLines, Clock, Eraser, KeyRound, Loader2, Lock, MessageSquareText, ShieldAlert, Sparkles } from "lucide-react";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/softrix/PageShell";
import { PasswordInput } from "@/components/softrix/PasswordInput";
import { VoiceRecorder, type VoiceValue } from "@/components/softrix/VoiceRecorder";
import {
  ATTEMPT_OPTIONS,
  EXPIRY_OPTIONS,
  MAX_HINT_LENGTH,
  MAX_TEXT_LENGTH,
  MIN_PASSWORD_LENGTH,
  passwordStrength,
  type AttemptValue,
  type ExpiryValue,
} from "@/lib/secret-rules";
import { createSecret } from "@/lib/secrets.functions";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create a Secret — Softrix" },
      { name: "description", content: "Write a text or voice message, protect it with a password and get a private link and QR code." },
      { property: "og:title", content: "Create a Secret — Softrix" },
      { property: "og:description", content: "Seal a text or voice message with a password in under a minute." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreatePage,
});

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

type Errors = Partial<Record<"text" | "voice" | "password" | "confirm" | "hint", string>>;

function Card({ step, title, icon, children }: { step: string; title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[1.75rem] border border-border bg-card p-5 shadow-soft sm:p-7">
      <header className="mb-5 flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary text-abyss">{icon}</span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">Step {step}</p>
          <h2 className="truncate text-lg font-semibold text-foreground">{title}</h2>
        </div>
      </header>
      {children}
    </section>
  );
}

function Chips<T extends string | number>({ options, value, onChange, label }: { options: readonly { value: T; label: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-all",
            value === o.value
              ? "border-primary bg-primary text-primary-foreground shadow-soft"
              : "border-input bg-card text-muted-foreground hover:border-teal hover:text-foreground",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function FieldError({ msg }: { msg?: string | undefined }) {
  if (!msg) return null;
  return <p className="mt-1.5 text-sm text-destructive" role="alert">{msg}</p>;
}

function CreatePage() {
  const navigate = useNavigate();
  const create = useServerFn(createSecret);
  const [kind, setKind] = useState<"text" | "voice">("text");
  const [text, setText] = useState("");
  const [voice, setVoice] = useState<VoiceValue>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [hint, setHint] = useState("");
  const [expiresIn, setExpiresIn] = useState<ExpiryValue>("24h");
  const [maxAttempts, setMaxAttempts] = useState<AttemptValue>(5);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const strength = passwordStrength(password);

  function validate(): Errors {
    const e: Errors = {};
    if (kind === "text" && !text.trim()) e.text = "Write a message to protect.";
    if (kind === "voice" && !voice) e.voice = "Record or upload a voice message.";
    if (password.length < MIN_PASSWORD_LENGTH) e.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
    if (confirm !== password) e.confirm = "Passwords don't match.";
    if (hint && password && hint.toLowerCase().includes(password.toLowerCase())) e.hint = "Your hint must not reveal the password.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setBusy(true);
    try {
      const payload =
        kind === "text"
          ? { kind, text }
          : { kind, audioBase64: await blobToBase64(voice!.blob), mimeType: voice!.mimeType || "audio/webm" };
      const res = await create({
        data: { ...payload, password, expiresIn, maxAttempts, ...(hint.trim() ? { hint: hint.trim() } : {}) },
      });
      if (!res.ok) {
        toast.error(res.error);
        return;
      }
      toast.success("Your secret is sealed.");
      navigate({ to: "/share/$id", params: { id: res.id } });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong while creating your secret. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell>
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-grid" />
        <div className="relative mx-auto max-w-3xl px-5 pb-24 pt-10 sm:pt-16">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">New secret</p>
            <h1 className="mt-3 text-4xl font-semibold text-foreground sm:text-5xl">Create your secret</h1>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">Your message is encrypted on the server before storage and unlocked with the password you choose.</p>
          </div>

          <form onSubmit={onSubmit} noValidate className="mt-10 space-y-5">
            <Card step="1" title="Your message" icon={<MessageSquareText className="h-4 w-4" />}>
              <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl bg-muted p-1.5" role="tablist" aria-label="Message type">
                {([
                  { v: "text", label: "Text Message", icon: MessageSquareText },
                  { v: "voice", label: "Voice Message", icon: AudioLines },
                ] as const).map((t) => (
                  <button
                    key={t.v}
                    type="button"
                    role="tab"
                    aria-selected={kind === t.v}
                    onClick={() => setKind(t.v)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold transition-all",
                      kind === t.v ? "bg-card text-foreground shadow-soft" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <t.icon className="h-4 w-4" /> {t.label}
                  </button>
                ))}
              </div>

              {kind === "text" ? (
                <div className="animate-fade-up">
                  <label htmlFor="msg" className="sr-only">Message</label>
                  <textarea
                    id="msg"
                    value={text}
                    maxLength={MAX_TEXT_LENGTH}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Write anything — in any language. It stays between you and the person with the password."
                    rows={8}
                    aria-invalid={!!errors.text || undefined}
                    className={cn(
                      "w-full resize-y rounded-2xl border border-input bg-background px-5 py-4 text-[16px] leading-relaxed text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-teal focus:ring-4 focus:ring-mist/60",
                      errors.text && "border-destructive",
                    )}
                  />
                  <div className="mt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setText("")}
                      disabled={!text}
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                    >
                      <Eraser className="h-3.5 w-3.5" /> Clear
                    </button>
                    <span className={cn("font-mono text-xs tabular-nums", text.length > MAX_TEXT_LENGTH * 0.9 ? "text-warning" : "text-muted-foreground")}>
                      {text.length.toLocaleString()} / {MAX_TEXT_LENGTH.toLocaleString()}
                    </span>
                  </div>
                  <FieldError msg={errors.text} />
                </div>
              ) : (
                <div className="animate-fade-up">
                  <VoiceRecorder value={voice} onChange={setVoice} />
                  <FieldError msg={errors.voice} />
                </div>
              )}
            </Card>

            <Card step="2" title="Password protection" icon={<KeyRound className="h-4 w-4" />}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="pw" className="mb-1.5 block text-sm font-medium text-foreground">Create password</label>
                  <PasswordInput id="pw" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" placeholder="At least 6 characters" invalid={!!errors.password} maxLength={128} />
                  <FieldError msg={errors.password} />
                </div>
                <div>
                  <label htmlFor="pw2" className="mb-1.5 block text-sm font-medium text-foreground">Confirm password</label>
                  <PasswordInput id="pw2" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" placeholder="Repeat password" invalid={!!errors.confirm} maxLength={128} />
                  <FieldError msg={errors.confirm} />
                </div>
              </div>
              <div className="mt-4" aria-live="polite">
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4].map((i) => (
                    <span
                      key={i}
                      className={cn(
                        "h-1.5 flex-1 rounded-full transition-colors duration-300",
                        strength.score >= i
                          ? strength.score <= 1 ? "bg-destructive" : strength.score === 2 ? "bg-warning" : strength.score === 3 ? "bg-teal" : "bg-success"
                          : "bg-border",
                      )}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">Strength: <span className="font-medium text-foreground">{strength.label}</span></p>
              </div>
              <div className="mt-5">
                <label htmlFor="hint" className="mb-1.5 block text-sm font-medium text-foreground">
                  Password hint <span className="font-normal text-muted-foreground">(optional, visible to receiver)</span>
                </label>
                <input
                  id="hint"
                  value={hint}
                  maxLength={MAX_HINT_LENGTH}
                  onChange={(e) => setHint(e.target.value)}
                  placeholder="e.g. Where we first met"
                  className="h-12 w-full rounded-xl border border-input bg-card px-4 text-[15px] text-foreground shadow-soft outline-none transition-all placeholder:text-muted-foreground focus:border-teal focus:ring-4 focus:ring-mist/60"
                />
                <FieldError msg={errors.hint} />
              </div>
            </Card>

            <Card step="3" title="Message settings" icon={<Clock className="h-4 w-4" />}>
              <div className="space-y-6">
                <div>
                  <p className="mb-2.5 flex items-center gap-2 text-sm font-medium text-foreground"><Clock className="h-4 w-4 text-teal" /> Expiration</p>
                  <Chips label="Expiration" options={EXPIRY_OPTIONS} value={expiresIn} onChange={setExpiresIn} />
                </div>
                <div>
                  <p className="mb-2.5 flex items-center gap-2 text-sm font-medium text-foreground"><ShieldAlert className="h-4 w-4 text-teal" /> Maximum attempts</p>
                  <Chips label="Maximum attempts" options={ATTEMPT_OPTIONS} value={maxAttempts} onChange={setMaxAttempts} />
                  <p className="mt-2 text-xs text-muted-foreground">When a selected attempt limit is reached, access is blocked and stored content is cleared. See our Privacy Policy for deletion limitations.</p>
                </div>
              </div>
            </Card>

            <Button type="submit" variant="hero" size="xl" className="w-full" disabled={busy}>
              {busy ? <><Loader2 className="animate-spin" /> Encrypting your secret…</> : <><Sparkles /> Generate Secret Message</>}
            </Button>
            <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" /> AES‑256‑GCM encryption · password never stored
            </p>
          </form>
        </div>
      </div>
    </PageShell>
  );
}
