import { createFileRoute, Link } from "@tanstack/react-router";

import { PostCard } from "@/components/post-card";
import { QuoteCta } from "@/components/quote-cta";
import { getAllPosts, getCategories } from "@/content/posts";

const title = "Blog do Ateliê da Ana — Costuras sob Medida e Consertos";
const description =
  "Dicas de costura sob medida, consertos, tecidos e cuidados com a roupa, direto da mesa de corte do Ateliê da Ana.";

// A rota inicial não define og:image: a hospedagem usa a prévia do projeto.
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const categoria = search["categoria"];
    return typeof categoria === "string" && categoria !== "" ? { categoria } : {};
  },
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
  component: Index,
});

const chip =
  "rounded-full border border-border px-4 py-1.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary";
const chipActive = "border-primary bg-primary text-primary-foreground hover:text-primary-foreground";

function Index() {
  const { categoria } = Route.useSearch();
  const posts = getAllPosts();
  const categories = getCategories();
  const active = categoria !== undefined && categories.includes(categoria) ? categoria : undefined;

  const [featured, ...others] = posts;
  const listed = active ? posts.filter((post) => post.category === active) : others;

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <section className="py-12 sm:py-16">
        <p className="text-sm font-bold tracking-widest text-primary uppercase">Blog do ateliê</p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight font-semibold text-foreground sm:text-6xl">
          Roupa que serve em você, <em className="text-primary">ponto por ponto</em>.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Histórias da mesa de corte, guias de medidas e tecidos e tudo o que você precisa saber
          antes de encomendar uma peça sob medida ou trazer uma roupa para consertar.
        </p>
      </section>

      {!active && featured ? (
        <section aria-label="Texto em destaque" className="grid gap-8 pb-14 md:grid-cols-5">
          <Link
            to="/posts/$slug"
            params={{ slug: featured.slug }}
            className="block overflow-hidden rounded-md border border-border shadow-paper md:col-span-3"
            tabIndex={-1}
            aria-hidden="true"
          >
            <img
              src={featured.cover}
              alt=""
              fetchPriority="high"
              width={1536}
              height={1024}
              className="aspect-[3/2] w-full object-cover"
            />
          </Link>
          <div className="flex flex-col justify-center md:col-span-2">
            <p className="text-xs font-bold tracking-widest text-primary uppercase">
              Em destaque · {featured.category}
            </p>
            <h2 className="mt-3 text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
              <Link
                to="/posts/$slug"
                params={{ slug: featured.slug }}
                className="decoration-primary decoration-2 underline-offset-4 hover:underline"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{featured.excerpt}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              {featured.dateLabel} · {featured.minutes} min de leitura
            </p>
          </div>
        </section>
      ) : null}

      <div className="stitch" />

      <section className="py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold text-foreground">
            {active ? active : "Últimos textos"}
          </h2>
          <nav aria-label="Assuntos" className="flex flex-wrap gap-2">
            <Link to="/" search={{}} className={`${chip} ${active ? "" : chipActive}`}>
              Todos
            </Link>
            {categories.map((category) => (
              <Link
                key={category}
                to="/"
                search={{ categoria: category }}
                className={`${chip} ${active === category ? chipActive : ""}`}
              >
                {category}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {listed.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      <QuoteCta />
    </div>
  );
}
