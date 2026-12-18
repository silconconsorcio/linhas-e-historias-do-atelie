import type { Post } from "@/content/posts";
import { cn } from "@/lib/utils";

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      <time dateTime={post.date}>{post.dateLabel}</time> · {post.minutes} min de leitura
    </p>
  );
}
