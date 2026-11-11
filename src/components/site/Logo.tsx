import { useId } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import {
  LOGO_BUTTERFLY_BODY,
  LOGO_BUTTERFLY_WINGS,
  LOGO_HEART,
  LOGO_SCRIPT,
  LOGO_TRANSFORM,
} from "./logo-paths";

/** The café's real logo (traced from the owner's artwork): monarch butterfly, "Mia's" in gold, red heart, CAFFÈ. */
export function Logo({ className, size = "md" }: { className?: string; size?: "md" | "lg" }) {
  const gradientId = `mias-gold-${useId().replace(/:/g, "")}`;
  return (
    <Link
      to="/"
      aria-label="Mia's Caffè — home"
      className={cn("inline-flex items-center", className)}
    >
      <svg
        viewBox="285 370 2260 1050"
        role="img"
        aria-hidden
        className={cn("h-auto overflow-visible", size === "lg" ? "w-72 sm:w-[28rem]" : "w-24")}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--primary-glow)" }} />
            <stop offset="55%" style={{ stopColor: "var(--primary)" }} />
            <stop offset="100%" style={{ stopColor: "oklch(0.68 0.1 70)" }} />
          </linearGradient>
        </defs>
        <g transform={LOGO_TRANSFORM}>
          <path d={LOGO_SCRIPT} fill={`url(#${gradientId})`} />
          <path d={LOGO_BUTTERFLY_BODY} className="fill-monarch-vein" />
          <path d={LOGO_BUTTERFLY_WINGS} className="fill-monarch" />
          <path d={LOGO_HEART} className="fill-ember" />
        </g>
        {/* grave accent on CAFFÈ (too fine to trace) */}
        <path
          d="M2440 1062 L2468 1096"
          stroke={`url(#${gradientId})`}
          strokeWidth={15}
          strokeLinecap="round"
        />
      </svg>
    </Link>
  );
}
