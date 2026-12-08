import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { DeveloperLinks } from "./DeveloperProfile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div className="col-span-2 space-y-3 lg:col-span-1">
          <Logo />
          <p className="text-sm text-muted-foreground">Your Message. Your Secret.</p>
        </div>
        <nav className="flex flex-col items-start gap-3 text-sm text-muted-foreground" aria-label="Footer navigation">
          <h2 className="mb-1 text-sm font-semibold text-foreground">Navigation</h2>
          <Link to="/" className="hover:text-foreground">Home</Link>
          <Link to="/how-it-works" className="hover:text-foreground">How It Works</Link>
          <Link to="/features" className="hover:text-foreground">Features</Link>
          <Link to="/create" className="hover:text-foreground">Create Secret</Link>
        </nav>
        <nav className="flex flex-col items-start gap-3 text-sm text-muted-foreground" aria-label="Information">
          <h2 className="mb-1 text-sm font-semibold text-foreground">Information</h2>
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/privacy-policy" className="hover:text-foreground">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-foreground">Terms &amp; Conditions</Link>
        </nav>
        <div>
          <h2 className="mb-2 text-sm font-semibold text-foreground">Developer</h2>
          <DeveloperLinks vertical />
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 Softrix. All rights reserved.</p>
          <p>Created by <Link to="/about" className="font-medium text-foreground hover:text-teal">Malik Tanveer</Link></p>
        </div>
      </div>
    </footer>
  );
}
