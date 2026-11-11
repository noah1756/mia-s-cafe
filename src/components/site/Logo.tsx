import { useId } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { MIAS_PATH, MIAS_TRANSFORM } from "./logo-paths";

/** The café's real "Mia's" lettering (traced from their logo) in gold, with the red heart over the i. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const gradientId = `mias-gold-${useId().replace(/:/g, "")}`;
  return (
    <Link
      to="/"
      aria-label="Mia's Caffé — home"
      className={cn("inline-flex items-center", className)}
    >
      <svg
        viewBox="230 20 1700 870"
        role="img"
        aria-hidden
        className={cn("h-auto overflow-visible", size === "lg" ? "w-64 sm:w-96" : "w-[5.5rem]")}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--primary-glow)" }} />
            <stop offset="55%" style={{ stopColor: "var(--primary)" }} />
            <stop offset="100%" style={{ stopColor: "oklch(0.68 0.1 70)" }} />
          </linearGradient>
        </defs>
        <g transform={MIAS_TRANSFORM} fill={`url(#${gradientId})`}>
          <path d={MIAS_PATH} />
        </g>
        <path
          transform="translate(1229 212) scale(5.2)"
          d="M0 8 C -10 0 -12 -4 -11 -7 C -10 -11 -4 -12 0 -6 C 4 -12 10 -11 11 -7 C 12 -4 10 0 0 8 Z"
          className="fill-ember"
        />
        <text
          x="1905"
          y="770"
          textAnchor="end"
          className="fill-foreground font-sans"
          style={{ fontSize: 112, fontWeight: 500, letterSpacing: "0.12em", opacity: 0.85 }}
        >
          CAFFÉ
        </text>
      </svg>
    </Link>
  );
}
