import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  script,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  script?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto flex max-w-2xl flex-col items-center gap-6 text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {script && <p className="font-script text-5xl leading-none text-gold sm:text-6xl">{script}</p>}
      <h2 className="text-4xl leading-tight text-foreground sm:text-5xl">{title}</h2>
      <div className="hairline max-w-[10rem]" />
      {children && <div className="text-base leading-relaxed text-muted-foreground">{children}</div>}
    </div>
  );
}

export function PageIntro({ eyebrow, script, title, children }: {
  eyebrow: string;
  script: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="section-luxe border-b border-border">
      <div className="container-luxe flex flex-col items-center gap-6 text-center animate-rise">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-script text-7xl font-normal leading-none text-gold sm:text-8xl">{script}</h1>
        <p className="font-display text-2xl text-foreground sm:text-3xl">{title}</p>
        <div className="hairline max-w-[10rem]" />
        {children && <div className="max-w-xl text-base leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
