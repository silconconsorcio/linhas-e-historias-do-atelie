import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

const title = "Encomendas e orçamentos — Ateliê da Ana";
const description =
  "Peça um orçamento de costura sob medida ou de conserto no Ateliê da Ana. Veja como funciona, do primeiro contato à entrega.";

export const Route = createFileRoute("/encomendas")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Encomendas,
});

const steps = [
  {
    name: "Conte o que você precisa",
    text: "Mande uma mensagem com fotos da peça ou da referência e diga para quando precisa.",
  },
  {
    name: "Receba o orçamento",
    text: "Cada peça é um caso, então avaliamos a sua e combinamos tudo com você. Para peças sob medida, marcamos uma visita para tirar medidas.",
  },
  {
    name: "Prova e ajustes",
    text: "Você prova a peça no ateliê e ajustamos o que for preciso antes do acabamento.",
  },
  {
    name: "Retirada",
    text: "A peça fica pronta, passada e pendurada, esperando por você.",
  },
];

function Encomendas() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="max-w-3xl py-12 sm:py-16">
        <p className="text-sm font-bold tracking-widest text-primary uppercase">Encomendas</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-foreground sm:text-6xl">
          Peça seu orçamento.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground">
          Seja uma barra para fazer ou um vestido para criar do zero, o primeiro passo é o mesmo:
          uma conversa. O orçamento é sem compromisso.
        </p>
        <Button asChild size="lg" className="mt-8">
          <a href={site.whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />
            Chamar no WhatsApp
          </a>
        </Button>
      </section>

      <div className="stitch" />

      <section className="py-12">
        <h2 className="text-3xl font-semibold text-foreground">Como funciona</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.name} className="rounded-md border border-border bg-card p-6 shadow-paper">
              <p className="font-display text-4xl font-semibold text-primary">{index + 1}</p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">{step.name}</h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-md bg-secondary px-6 py-10 sm:px-12">
        <h2 className="text-3xl font-semibold text-foreground">Onde estamos</h2>
        <dl className="mt-6 grid gap-6 text-lg sm:grid-cols-3">
          <div>
            <dt className="text-sm font-bold tracking-widest text-primary uppercase">Endereço</dt>
            <dd className="mt-1 text-foreground">{site.address}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold tracking-widest text-primary uppercase">Horário</dt>
            <dd className="mt-1 text-foreground">{site.hours}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold tracking-widest text-primary uppercase">WhatsApp</dt>
            <dd className="mt-1 text-foreground">{site.whatsappLabel}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
