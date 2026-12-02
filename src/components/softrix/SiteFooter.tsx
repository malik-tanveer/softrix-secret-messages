import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DEVELOPER, DeveloperLinks } from "./DeveloperProfile";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-5">
        <section className="my-10 flex flex-col gap-5 rounded-3xl border border-border bg-secondary/40 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              Your next message
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Ready to share something private?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Write a text or voice message, protect it with a password, and share it your way.
            </p>
          </div>
          <Button asChild variant="hero" size="lg" className="shrink-0">
            <Link to="/create">
              Create a secret <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </section>

        <div className="grid grid-cols-1 gap-x-8 gap-y-9 border-t border-border py-9 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-8 lg:py-12">
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              Your Message. Your Secret. Create password-protected text and voice messages to share
              with someone you trust.
            </p>
            <a
              href={`mailto:${DEVELOPER.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-teal"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact the developer
            </a>
          </div>

          <nav className="flex flex-col items-start gap-3 text-sm" aria-label="Product">
            <h2 className="mb-1 text-sm font-semibold text-foreground">Product</h2>
            <Link
              to="/create"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Create a secret
            </Link>
            <Link
              to="/features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              to="/how-it-works"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              How it works
            </Link>
          </nav>

          <nav className="flex flex-col items-start gap-3 text-sm" aria-label="Explore">
            <h2 className="mb-1 text-sm font-semibold text-foreground">Explore</h2>
            <Link to="/" className="text-muted-foreground transition-colors hover:text-foreground">
              Home
            </Link>
            <Link
              to="/about"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              to="/privacy-policy"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Terms &amp; Conditions
            </Link>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="mb-1 text-sm font-semibold text-foreground">Connect</h2>
            <p className="text-xs leading-5 text-muted-foreground">{DEVELOPER.role}</p>
            <div className="mt-2">
              <DeveloperLinks vertical />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Softrix. All rights reserved.</p>
          <p>
            Created by{" "}
            <Link
              to="/about"
              className="font-medium text-foreground transition-colors hover:text-teal"
            >
              {DEVELOPER.name}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
