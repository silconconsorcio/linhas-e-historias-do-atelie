import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="py-12 sm:py-16">
      <p className="text-sm font-bold tracking-widest text-primary uppercase">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-semibold text-balance text-foreground sm:text-6xl">
        {title}
      </h1>
      <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}
