import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src="/favicon.png"
      alt="Softrix logo"
      width={64}
      height={64}
      className={cn("h-7 w-7 object-contain", className)}
    />
  );
}

export function Logo({ tone = "default", className }: { tone?: "default" | "ink"; className?: string }) {
  return (
    <Link to="/" className={cn("group flex items-center gap-2.5", className)} aria-label="Softrix home">
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl transition-transform group-hover:scale-105",
          tone === "ink" ? "bg-ink-foreground" : "bg-card shadow-soft ring-1 ring-border",
        )}
      >
        <LogoMark className="h-6" />
      </span>
      <span
        className={cn(
          "font-display text-xl font-semibold tracking-tight",
          tone === "ink" ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Softrix
      </span>
    </Link>
  );
}
