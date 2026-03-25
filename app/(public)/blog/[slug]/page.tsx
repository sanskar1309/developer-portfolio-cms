import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/config";
import { MarkdownContent } from "@/components/public/MarkdownContent";

export const revalidate = 3600; // re-generate at most once per hour

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true },
    });
    return posts.map(({ slug }) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt ?? post.title,
    openGraph: {
      type: "article",
      title: `${post.title} | ${siteConfig.name}`,
      description: post.excerpt ?? post.title,
      ...(post.coverImageUrl && { images: [{ url: post.coverImageUrl }] }),
      publishedTime: post.publishedAt?.toISOString(),
      authors: [siteConfig.name],
    },
  };
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug, published: true } });
  if (!post) notFound();

  // JSON-LD Article structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt ?? post.title,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    url: `${siteConfig.url}/blog/${post.slug}`,
    ...(post.coverImageUrl && { image: post.coverImageUrl }),
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Back */}
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
      >
        <ChevronLeft size={14} />
        All posts
      </Link>

      {/* Header */}
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {post.publishedAt && (
            <time className="text-sm text-gray-500 dark:text-gray-400" dateTime={post.publishedAt.toISOString()}>
              {formatDate(post.publishedAt)}
            </time>
          )}
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-gray-100 dark:bg-gray-800 px-2 py-0.5 text-xs font-medium text-gray-600 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-4xl">
          {post.title}
        </h1>
        {post.excerpt && (
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">{post.excerpt}</p>
        )}
      </header>

      {/* Cover image */}
      {post.coverImageUrl && (
        <div className="relative mb-10 aspect-video overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
          <Image
            src={post.coverImageUrl}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Content */}
      <MarkdownContent content={post.content} />

      {/* Author footer */}
      <div className="mt-16 border-t border-gray-100 dark:border-gray-800 pt-8">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Written by{" "}
          <Link href="/#about" className="font-medium text-gray-900 dark:text-gray-100 hover:underline">
            {siteConfig.name}
          </Link>
        </p>
      </div>
    </div>
  );
}
