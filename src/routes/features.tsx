import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/softrix/PageShell";
import { FeaturesSection, FinalCta } from "@/components/softrix/sections";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — Softrix" },
      { name: "description", content: "Password‑protected text and voice secrets, QR code sharing, unique links and instant unlocking." },
      { property: "og:title", content: "Features — Softrix" },
      { property: "og:description", content: "Everything a secret needs: encryption, passwords, QR codes and expiring links." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <PageShell>
      <FeaturesSection />
      <FinalCta />
    </PageShell>
  ),
});
