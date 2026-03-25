import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { BlogCard } from "@/components/public/BlogCard";

export const revalidate = 3600; // re-generate at most once per hour

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles, deep-dives, and learning notes by Sanskar Maharwade.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost
    .findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } })
    .catch(() => []);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          Writing
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Blog
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-300">
          Writing about engineering, architecture, and things I&apos;m learning.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-zinc-500 dark:text-zinc-400">No posts published yet.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
