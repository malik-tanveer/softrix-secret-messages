import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Loader2, Lock, Unlock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/softrix/PageShell";
import { PasswordInput } from "@/components/softrix/PasswordInput";
import { CipherReveal } from "@/components/softrix/CipherReveal";
import { AudioPlayer } from "@/components/softrix/AudioPlayer";
import { getSecretMeta, unlockSecret, type UnlockResult } from "@/lib/secrets.functions";

const secretQuery = (id: string) => queryOptions({
  queryKey: ["secret-meta", id],
  queryFn: () => getSecretMeta({ data: { id } }),
  staleTime: 0,
});

export const Route = createFileRoute("/message/$id")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(secretQuery(params.id)),
  head: () => ({ meta: [
    { title: "Unlock a Secret — Softrix" },
    { name: "description", content: "Open a password-protected Softrix text or voice message." },
    { property: "og:title", content: "Unlock a Secret — Softrix" },
    { property: "og:description", content: "Enter the password to open your private message." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex" },
  ] }),
  component: MessagePage,
});

function UnlockedVoice({ audioBase64, mimeType }: { audioBase64: string; mimeType: string }) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    const bytes = Uint8Array.from(atob(audioBase64), (char) => char.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: mimeType }));
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [audioBase64, mimeType]);
  return src ? <AudioPlayer src={src} /> : null;
}

function MessagePage() {
  const { id } = Route.useParams();
  const { data: meta } = useSuspenseQuery(secretQuery(id));
  const unlock = useServerFn(unlockSecret);
  const [password, setPassword] = useState("");
  const [result, setResult] = useState<UnlockResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { setPassword(""); setResult(null); setError(""); }, [id]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!password || busy) return;
    setBusy(true); setError("");
    try {
      const response = await unlock({ data: { id, password } });
      setResult(response);
      setPassword("");
      if (response.status === "wrong_password") setError("Incorrect password. Please try again.");
      if (response.status === "rate_limited") setError("Too many unlock requests. Please try again later.");
    } catch { setError("This secret could not be opened. Please try again."); }
    finally { setBusy(false); }
  }

  const status = result?.status === "wrong_password" && result.nowLocked ? "locked"
    : result && ["expired", "locked", "not_found"].includes(result.status) ? result.status : meta.status;
  const revealed = result?.status === "ok";
  const remaining = result?.status === "wrong_password" ? result.attemptsRemaining : meta.status === "not_found" ? null : meta.attemptsRemaining;
  const unavailable = status !== "available";

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl px-5 py-14 sm:py-20">
        <div className="text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-secondary text-teal">{revealed ? <Unlock className="h-7 w-7" /> : <Lock className="h-7 w-7" />}</span>
          <h1 className="mt-6 text-4xl font-semibold">{revealed ? "Your secret is unlocked" : unavailable ? "Secret unavailable" : "Unlock your secret"}</h1>
          <p className="mt-4 text-muted-foreground">{revealed ? "A private message, shared with you." : status === "expired" ? "This secret has expired." : status === "locked" ? "This secret is locked after too many incorrect passwords." : status === "not_found" ? "This secret could not be found." : "Enter the password shared with you to open this message."}</p>
        </div>
        {revealed && result.status === "ok" ? <section aria-label="Unlocked message" className="mt-10 rounded-lg border border-border bg-card p-6 shadow-soft">
          {result.kind === "text" ? <CipherReveal text={result.text} className="whitespace-pre-wrap break-words text-lg leading-8" /> : <UnlockedVoice audioBase64={result.audioBase64} mimeType={result.mimeType} />}
        </section> : !unavailable ? <form onSubmit={submit} className="mt-10 space-y-5 rounded-lg border border-border bg-card p-6 shadow-soft">
          {meta.status === "available" && meta.hint && <p className="text-sm text-muted-foreground">Password hint: <span className="break-words text-foreground">{meta.hint}</span></p>}
          <div><label htmlFor="unlock-password" className="mb-2 block text-sm font-medium">Password</label><PasswordInput id="unlock-password" value={password} onChange={(event) => setPassword(event.target.value)} maxLength={128} required autoComplete="off" /></div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {remaining !== null && <p className="text-sm text-muted-foreground">{remaining} incorrect-password attempts remaining</p>}
          <Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy || !password}>{busy ? <Loader2 className="animate-spin" /> : <Unlock />}{busy ? "Unlocking…" : "Unlock Message"}</Button>
        </form> : null}
      </div>
    </PageShell>
  );
}