import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/softrix/PageShell";
import { FlowVisual } from "@/components/softrix/FlowVisual";
import { FinalCta, HowItWorksSection, SectionHeading } from "@/components/softrix/sections";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Softrix" },
      { name: "description", content: "Create your secret, protect and share it, and let your friend unlock it with the password." },
      { property: "og:title", content: "How It Works — Softrix" },
      { property: "og:description", content: "Three simple steps to share a password‑protected secret message." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PageShell>
      <section className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        <SectionHeading eyebrow="The journey" title="From your words to their eyes only." body="Tap through each stage to see what happens to your message." />
        <div className="mt-12">
          <FlowVisual />
        </div>
      </section>
      <HowItWorksSection />
      <FinalCta />
    </PageShell>
  ),
});
