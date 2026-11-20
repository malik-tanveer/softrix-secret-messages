import { KeyRound, Lock, MessageSquareText, QrCode, Unlock } from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { CipherReveal } from "./CipherReveal";

const STAGES = [
  { icon: MessageSquareText, label: "Write Message" },
  { icon: KeyRound, label: "Password Protection" },
  { icon: QrCode, label: "QR Code" },
  { icon: Unlock, label: "Unlock Message" },
];

const SAMPLE = "Meet me at the old café at 7. Bring the letter — and tell no one.";

function useTyped(text: string, active: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    const id = setInterval(() => setN((v) => (v >= text.length ? v : v + 1)), 28);
    return () => clearInterval(id);
  }, [active, text]);
  return text.slice(0, n);
}

export function FlowVisual() {
  const [stage, setStage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [qr, setQr] = useState<string>("");
  const typed = useTyped(SAMPLE, stage === 0);

  useEffect(() => {
    QRCode.toDataURL("https://softrix.app/message/k3Yp9xQv2LmTzA7r", {
      margin: 1,
      width: 320,
      color: { dark: "#0B2E33", light: "#FFFFFF" },
    }).then(setQr);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setStage((s) => (s + 1) % STAGES.length), stage === 0 ? 3200 : 2800);
    return () => clearTimeout(id);
  }, [stage, paused]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-mist/50 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2rem] bg-ink-gradient p-5 text-ink-foreground shadow-elevated sm:p-7">
        <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-50" />

        {/* stepper */}
        <div className="relative grid grid-cols-4 gap-2" role="tablist" aria-label="How a secret travels">
          {STAGES.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              aria-selected={stage === i}
              onClick={() => setStage(i)}
              className={cn(
                "group flex flex-col items-center gap-2 rounded-2xl px-1 py-3 text-center transition-all",
                stage === i ? "bg-ink-foreground/10" : "hover:bg-ink-foreground/5",
              )}
            >
              <span
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-xl border transition-all duration-300",
                  stage === i
                    ? "border-mist bg-mist text-abyss shadow-glow"
                    : i < stage
                      ? "border-mist/40 text-mist"
                      : "border-ink-border text-ink-muted",
                )}
              >
                <s.icon className="h-4 w-4" />
              </span>
              <span className={cn("text-[11px] font-medium leading-tight sm:text-xs", stage === i ? "text-ink-foreground" : "text-ink-muted")}>
                {s.label}
              </span>
            </button>
          ))}
        </div>
        <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-ink-foreground/10">
          <div
            className="h-full rounded-full bg-mist transition-all duration-700 ease-out"
            style={{ width: `${((stage + 1) / STAGES.length) * 100}%` }}
          />
        </div>

        {/* stage panel */}
        <div className="relative mt-5 h-[260px] rounded-3xl border border-ink-border bg-ink-card/60 p-5 sm:h-[280px] sm:p-6">
          {stage === 0 && (
            <div key="w" className="animate-fade-up">
              <p className="text-xs font-medium uppercase tracking-widest text-ink-muted">New secret · Text</p>
              <p className="mt-4 min-h-[96px] text-lg leading-relaxed sm:text-xl">
                {typed}
                <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-mist" />
              </p>
              <p className="mt-6 text-right font-mono text-xs text-ink-muted">{typed.length} / 5000</p>
            </div>
          )}
          {stage === 1 && (
            <div key="p" className="flex h-full flex-col justify-center animate-fade-up">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-mist text-abyss animate-pop">
                <Lock className="h-7 w-7" />
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-ink-border bg-ink/60 px-4 py-3">
                <KeyRound className="h-4 w-4 text-mist" />
                <span className="font-mono tracking-[0.35em] text-mist">••••••••••</span>
              </div>
              <div className="mt-3 flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="h-1.5 flex-1 rounded-full bg-mist" style={{ opacity: 0.4 + i * 0.2 }} />
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-muted">Strong · AES‑256 encrypted</p>
            </div>
          )}
          {stage === 2 && (
            <div key="q" className="flex h-full items-center justify-center gap-6 animate-fade-up">
              <div className="rounded-2xl bg-card p-3 shadow-glow animate-pop">
                {qr ? <img src={qr} alt="Example QR code" className="h-36 w-36 sm:h-40 sm:w-40" /> : <div className="h-36 w-36" />}
              </div>
              <div className="hidden max-w-[10rem] space-y-2 sm:block">
                <p className="text-sm font-medium">Scan to open</p>
                <p className="break-all font-mono text-[11px] text-ink-muted">softrix.app/message/k3Yp9xQv…</p>
              </div>
            </div>
          )}
          {stage === 3 && (
            <div key="u" className="animate-fade-up">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-mist">
                <Unlock className="h-3.5 w-3.5" /> Unlocked
              </div>
              <CipherReveal text={SAMPLE} className="mt-4 text-lg leading-relaxed sm:text-xl" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
