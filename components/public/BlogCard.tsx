import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/app/generated/prisma/client";

interface BlogCardProps {
  post: BlogPost;
}

function formatDate(date: Date | null): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex overflow-hidden rounded-xl border border-white/60 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-indigo-300/70 dark:hover:border-indigo-500/40 hover:shadow-[0_8px_32px_rgba(99,102,241,0.15),inset_0_1px_0_rgba(255,255,255,0.8)] dark:hover:shadow-[0_8px_32px_rgba(99,102,241,0.15),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300">
      {/* Left — content */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-5 sm:p-6">
        {/* Tags + date */}
        <div className="flex flex-wrap items-center gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-md border border-indigo-500/15 bg-indigo-500/8 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"
            >
              {tag}
            </span>
          ))}
          {post.publishedAt && (
            <time
              className="text-xs text-zinc-500 dark:text-zinc-400"
              dateTime={post.publishedAt.toISOString()}
            >
              {formatDate(post.publishedAt)}
            </time>
          )}
        </div>

        {/* Title */}
        <div>
          <Link href={`/blog/${post.slug}`}>
            <h2 className="font-display text-lg font-semibold leading-snug text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400 transition-colors">
              {post.title}
            </h2>
          </Link>

          {post.excerpt && (
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {post.excerpt}
            </p>
          )}
        </div>

        {/* Read more */}
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
        >
          Read more
          <span aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>

      {/* Right — cover image */}
      {post.coverImageUrl && (
        <div className="relative hidden w-44 shrink-0 overflow-hidden sm:block sm:w-48 lg:w-56">
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-indigo-950/0 group-hover:bg-indigo-950/10 transition-colors duration-300" />
        </div>
      )}
    </article>
  );
}
