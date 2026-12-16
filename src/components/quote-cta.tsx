import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export function QuoteCta() {
  return (
    <section className="rounded-md border-2 border-dashed border-primary/50 bg-card px-6 py-10 text-center sm:px-12">
      <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
        Tem uma peça para ajustar ou uma ideia para costurar?
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Conte o que você precisa e receba um orçamento sem compromisso.
      </p>
      <Button asChild size="lg" className="mt-6">
        <Link to="/encomendas">Pedir orçamento</Link>
      </Button>
    </section>
  );
}
