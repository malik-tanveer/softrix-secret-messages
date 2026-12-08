import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FlowVisual } from "@/components/softrix/FlowVisual";
import { DeveloperProfile } from "@/components/softrix/DeveloperProfile";
import { PageShell } from "@/components/softrix/PageShell";
import { FeaturesSection, FinalCta, HowItWorksSection } from "@/components/softrix/sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Softrix — Your Message. Your Secret." },
      { name: "description", content: "Write a private message, protect it with a password and share it by link or QR code. Only the right password unlocks it." },
      { property: "og:title", content: "Softrix — Your Message. Your Secret." },
      { property: "og:description", content: "Password‑protected secret text and voice messages, shared by private link or QR code." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-grid" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-mist/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
              <ShieldCheck className="h-3.5 w-3.5 text-teal" /> AES‑256 encrypted · No account needed
            </div>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] text-foreground sm:text-6xl lg:text-[4.25rem]">
              Your Secrets Deserve a <span className="text-gradient">Private Space.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Write your message, protect it with a password, and share it through a private link or QR code. Only the person with the correct password can unlock it.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <Link to="/create">
                  <Sparkles /> Create a Secret
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl">
                <Link to="/features">
                  Explore Features <ArrowRight />
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Lock className="h-4 w-4 text-teal" /> Text & voice</span>
              <span className="h-4 w-px bg-border" />
              <span>Self‑expiring links</span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span className="hidden sm:block">Attempt limits</span>
            </div>
          </div>
          <FlowVisual />
        </div>
      </section>
      <FeaturesSection />
      <HowItWorksSection />
      <DeveloperProfile />
      <FinalCta />
    </PageShell>
  );
}
