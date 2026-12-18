import { Link } from "@tanstack/react-router";

import { PostMeta } from "@/components/post-meta";
import type { Post } from "@/content/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col">
      <Link
        to="/posts/$slug"
        params={{ slug: post.slug }}
        className="block overflow-hidden rounded-md border border-border bg-card shadow-paper"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          width={1536}
          height={1024}
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      </Link>
      <p className="mt-4 text-xs font-bold tracking-widest text-primary uppercase">
        {post.category}
      </p>
      <h3 className="mt-2 text-2xl leading-snug font-semibold text-foreground">
        <Link
          to="/posts/$slug"
          params={{ slug: post.slug }}
          className="decoration-primary decoration-2 underline-offset-4 hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-base leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <PostMeta post={post} className="mt-auto pt-3" />
    </article>
  );
}
