import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  return (
    <Link
      to="/"
      aria-label="Mia's Caffé — home"
      className={cn("inline-flex flex-col items-center leading-none", className)}
    >
      <span
        className={cn(
          "relative font-script leading-tight text-gold",
          size === "lg" ? "text-[5.5rem] sm:text-[8rem]" : "text-[2.4rem]",
        )}
      >
        Mia&apos;s
        <span
          aria-hidden
          className={cn(
            "absolute rounded-full bg-ember",
            size === "lg" ? "-right-3 top-6 h-3 w-3 sm:top-9" : "-right-1.5 top-2 h-1.5 w-1.5",
          )}
        />
      </span>
      <span
        className={cn(
          "font-sans font-medium uppercase text-foreground/80",
          size === "lg" ? "mt-1 text-xs tracking-[0.7em]" : "-mt-1 text-[0.55rem] tracking-[0.55em]",
        )}
      >
        Caffé
      </span>
    </Link>
  );
}
