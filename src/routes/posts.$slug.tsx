import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { PostCard } from "@/components/post-card";
import { QuoteCta } from "@/components/quote-cta";
import { getPost, getRelatedPosts, type PostBlock } from "@/content/posts";

export const Route = createFileRoute("/posts/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post, related: getRelatedPosts(params.slug, 3) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Texto não encontrado — Ateliê da Ana" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} — Ateliê da Ana`;
    return {
      meta: [
        { title },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
  errorComponent: PostError,
});

function PostNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl font-semibold text-foreground">Texto não encontrado</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Este texto não existe ou mudou de endereço.
      </p>
      <Link to="/" className="mt-6 inline-block font-medium text-primary underline underline-offset-4">
        Ver todos os textos
      </Link>
    </div>
  );
}

function PostError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <h1 className="text-4xl font-semibold text-foreground">Este texto não carregou</h1>
      <Link to="/" className="mt-6 inline-block font-medium text-primary underline underline-offset-4">
        Voltar ao blog
      </Link>
    </div>
  );
}

function Block({ block }: { block: PostBlock }) {
  if (block.type === "h2") {
    return <h2 className="mt-10 text-2xl font-semibold text-foreground sm:text-3xl">{block.text}</h2>;
  }
  if (block.type === "list") {
    return (
      <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-foreground marker:text-primary">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="mt-5 text-lg leading-relaxed text-foreground">{block.text}</p>;
}

function PostPage() {
  const { post, related } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <article className="mx-auto max-w-3xl pt-10 sm:pt-14">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Todos os textos
        </Link>
        <p className="mt-8 text-xs font-bold tracking-widest text-primary uppercase">
          {post.category}
        </p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold text-foreground sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <p className="mt-4 text-sm text-muted-foreground">
          <time dateTime={post.date}>{post.dateLabel}</time> · {post.minutes} min de leitura
        </p>
        <img
          src={post.cover}
          alt={post.coverAlt}
          fetchPriority="high"
          width={1536}
          height={1024}
          className="mt-8 aspect-[3/2] w-full rounded-md border border-border object-cover shadow-paper"
        />
        <div className="mt-8">
          {post.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </div>
      </article>

      <div className="mx-auto mt-14 max-w-3xl">
        <QuoteCta />
      </div>

      <section className="mt-16">
        <div className="stitch" />
        <h2 className="mt-10 text-3xl font-semibold text-foreground">Leia também</h2>
        <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <PostCard key={item.slug} post={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
