import { createFileRoute } from "@tanstack/react-router";

import { QuoteCta } from "@/components/quote-cta";

const title = "Sobre o Ateliê da Ana — Costuras sob Medida e Consertos";
const description =
  "Conheça o Ateliê da Ana: roupas feitas sob medida e consertos cuidadosos, com prova, conversa e acabamento à mão.";

export const Route = createFileRoute("/sobre")({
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
  component: Sobre,
});

const services = [
  {
    name: "Costura sob medida",
    text: "Vestidos, saias, calças, camisas e peças para ocasiões especiais, desenhadas e costuradas para o seu corpo.",
  },
  {
    name: "Consertos e ajustes",
    text: "Barras, cintura, laterais, mangas, zíperes, botões e forros. Sua roupa volta a servir como deveria.",
  },
  {
    name: "Reformas",
    text: "Peças antigas ou herdadas ganham novo modelo e voltam para o uso, em vez de ficarem paradas no armário.",
  },
];

function Sobre() {
  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="max-w-3xl py-12 sm:py-16">
        <p className="text-sm font-bold tracking-widest text-primary uppercase">Sobre o ateliê</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-foreground sm:text-6xl">
          Feito com calma, para durar.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground">
          O Ateliê da Ana nasceu de uma ideia simples: roupa boa é a que serve em você. Aqui cada
          peça passa por conversa, medida e prova, e cada conserto é feito com o mesmo cuidado de
          uma peça nova.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-foreground">
          Neste blog, a Ana divide o que aprende todos os dias na mesa de corte: como escolher um
          tecido, quando vale a pena ajustar uma roupa e como cuidar do que você já tem.
        </p>
      </section>

      <div className="stitch" />

      <section className="py-12">
        <h2 className="text-3xl font-semibold text-foreground">O que fazemos</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.name}
              className="rounded-md border border-border bg-card p-6 shadow-paper"
            >
              <h3 className="text-2xl font-semibold text-foreground">{service.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{service.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <QuoteCta />
    </div>
  );
}
