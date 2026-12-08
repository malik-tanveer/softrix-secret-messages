import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  AudioLines,
  KeyRound,
  Link2,
  MessageSquareText,
  QrCode,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const FEATURES = [
  { icon: ShieldCheck, title: "Password Protected Messages", body: "Every secret is sealed with a password you choose. Without it, nothing opens." },
  { icon: MessageSquareText, title: "Secret Text Messages", body: "Write naturally in any language. We encrypt it with AES‑256 before it's stored." },
  { icon: AudioLines, title: "Private Voice Messages", body: "Record or upload audio. The file is encrypted on the server before it is stored." },
  { icon: QrCode, title: "QR Code Sharing", body: "Every secret gets its own QR code, ready to copy, download or share." },
  { icon: Link2, title: "Unique Secret Links", body: "Random 128‑bit links, one per secret. Create and share without an account." },
  { icon: Unlock, title: "Instant Message Unlocking", body: "Your receiver enters the password and the message reveals itself in seconds." },
];

export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-base text-muted-foreground sm:text-lg">{body}</p>}
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Features"
        title="Everything a secret needs."
        body="Thoughtful privacy tools, designed to feel effortless for you and the person you trust."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <article
            key={f.title}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-mist/40 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
            <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-ink-gradient text-mist shadow-soft">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="relative mt-6 text-lg font-semibold text-foreground">{f.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  { n: "01", icon: MessageSquareText, title: "Create your secret.", body: "Type a message or record your voice. Choose when it expires and how many tries are allowed." },
  { n: "02", icon: KeyRound, title: "Protect and share it.", body: "Set a password, then send the private link or QR code. Share the password separately." },
  { n: "03", icon: Unlock, title: "Let your friend unlock it.", body: "They open the link, enter the password, and watch your message decrypt before their eyes." },
];

export function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden bg-ink-gradient py-20 text-ink-foreground sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-60" />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl md:text-5xl">Three steps. A little more privacy.</h2>
          <p className="mt-4 text-base text-ink-muted sm:text-lg">Password-protected sharing for the person you choose to trust.</p>
        </div>
        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="relative rounded-3xl border border-ink-border glass-ink p-7 animate-fade-up"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-5xl font-semibold text-glow-gradient">{s.n}</span>
                <s.icon className="h-6 w-6 text-mist" />
              </div>
              <h3 className="mt-8 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-mist-gradient px-6 py-16 text-center shadow-elevated sm:px-12">
        <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-card/60 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-sage/50 blur-3xl" />
        <h2 className="relative text-3xl font-semibold text-abyss sm:text-5xl">Ready to share something private?</h2>
        <p className="relative mx-auto mt-4 max-w-lg text-abyss/70">It takes less than a minute. No account, no sign up — just your secret and a password.</p>
        <Button asChild variant="hero" size="xl" className="relative mt-8">
          <Link to="/create">
            Create Your Secret <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
