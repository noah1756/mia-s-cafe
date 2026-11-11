import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const TABS = [
  { to: "/", label: "Lobby" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="container-luxe flex h-16 items-center justify-center">
        <Logo />
      </div>
      <nav aria-label="Main" className="border-t border-border/60">
        <ul className="container-luxe grid grid-cols-5">
          {TABS.map((tab) => (
            <li key={tab.to} className="min-w-0">
              <Link
                to={tab.to}
                activeOptions={{ exact: true }}
                className="group relative flex h-12 items-center justify-center text-[0.62rem] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary sm:text-xs sm:tracking-[0.3em]"
              >
                {tab.label}
                <span className="absolute inset-x-3 bottom-0 h-px scale-x-0 bg-gold transition-transform duration-500 group-data-[status=active]:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
