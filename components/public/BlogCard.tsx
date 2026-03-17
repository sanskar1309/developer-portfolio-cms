import Link from "next/link";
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
    <article className="group border-b border-gray-100 py-6 last:border-0 dark:border-gray-800">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          {post.publishedAt && (
            <time
              className="text-xs text-gray-400 dark:text-gray-500"
              dateTime={post.publishedAt.toISOString()}
            >
              {formatDate(post.publishedAt)}
            </time>
          )}
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-500 dark:bg-gray-800 dark:text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-lg font-semibold text-gray-900 group-hover:text-gray-600 dark:text-gray-50 dark:group-hover:text-gray-300 transition-colors">
            {post.title}
          </h2>
        </Link>

        {post.excerpt && (
          <p className="line-clamp-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            {post.excerpt}
          </p>
        )}

        <Link
          href={`/blog/${post.slug}`}
          className="mt-1 inline-flex text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100 transition-colors"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}
