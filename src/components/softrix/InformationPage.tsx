import type { ReactNode } from "react";
import { PageShell } from "./PageShell";

export function InformationPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <header className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:py-20">
          <p className="text-xs font-semibold uppercase text-teal">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </div>
      </header>
      {children}
    </PageShell>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3 border-b border-border pb-8 last:border-0 last:pb-0">
      <h2 className="text-lg font-semibold leading-snug text-foreground sm:text-xl">{title}</h2>
      <div className="space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
}
