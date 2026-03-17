import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { BlogCard } from "@/components/public/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles, deep-dives, and learning notes by Sanskar Maharwade.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          Blog
        </h1>
        <p className="mt-3 text-gray-500 dark:text-gray-400">
          Writing about engineering, architecture, and things I'm learning.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-gray-400 dark:text-gray-500">No posts published yet.</p>
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
