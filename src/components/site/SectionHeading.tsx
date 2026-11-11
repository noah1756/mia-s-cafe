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
    <div className={cn("mx-auto flex max-w-2xl flex-col items-center gap-4 text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {script && <p className="font-script text-5xl leading-tight sm:text-6xl"><span className="text-gold">{script}</span></p>}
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
    <section className="border-b border-border py-12 sm:py-16">
      <div className="container-luxe flex flex-col items-center gap-4 text-center animate-rise">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-script text-6xl font-normal leading-tight sm:text-8xl"><span className="text-gold">{script}</span></h1>
        <p className="font-display text-2xl text-foreground sm:text-3xl">{title}</p>
        <div className="hairline max-w-[10rem]" />
        {children && <div className="max-w-xl text-base leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
