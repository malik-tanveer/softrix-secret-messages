import { ArrowUpRight, Github, Globe, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const DEVELOPER = {
  name: "Malik Tanveer",
  role: "Full Stack Developer",
  email: "mtanveerdev.33@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/malik-tanveer", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/", icon: Linkedin },
    { label: "Portfolio", href: "https://tanveer-49ddc.web.app/", icon: Globe },
  ],
} as const;

export function DeveloperLinks({ vertical = false }: { vertical?: boolean }) {
  return (
    <div className={cn("flex", vertical ? "flex-col items-start gap-1" : "flex-wrap gap-2")}>
      {DEVELOPER.links.map(({ label, href, icon: Icon }) => (
        <Button key={label} asChild variant="ghost" size="sm" className={cn("text-muted-foreground hover:text-foreground", vertical && "-ml-3.5")}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" /> {label} <ArrowUpRight aria-hidden="true" className="opacity-60" />
          </a>
        </Button>
      ))}
    </div>
  );
}

export function DeveloperProfile() {
  return (
    <section aria-labelledby="developer-heading" className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1fr_1.4fr] md:gap-16 sm:py-20">
        <div>
          <p className="text-xs font-semibold uppercase text-teal">The person behind Softrix</p>
          <h2 id="developer-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">Meet the Developer</h2>
        </div>
        <div className="flex items-start gap-5">
          <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-lg border border-border bg-card font-display text-xl font-semibold text-teal">MT</span>
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold">{DEVELOPER.name}</h3>
            <p className="mt-1 text-sm font-medium text-teal">{DEVELOPER.role}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">I developed Softrix as a privacy-focused secret messaging application, giving people a simple way to share password-protected text and voice messages with someone they trust.</p>
            <div className="mt-5 -ml-3.5"><DeveloperLinks /></div>
            <a href={`mailto:${DEVELOPER.email}`} className="mt-3 inline-flex max-w-full items-center gap-2 text-sm text-muted-foreground hover:text-teal"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="break-all">{DEVELOPER.email}</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DeveloperContact() {
  return <p>For questions about Softrix, privacy requests, or these terms, email Malik Tanveer at <a className="break-all font-medium text-teal underline underline-offset-4 hover:text-foreground" href={`mailto:${DEVELOPER.email}`}>{DEVELOPER.email}</a>. Do not send your secret password or private message content.</p>;
}