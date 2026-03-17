import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { BlogPostForm } from "@/components/admin/BlogPostForm";
import { createBlogPost } from "@/actions/blog";

export const metadata: Metadata = {
  title: "New Post",
  robots: { index: false, follow: false },
};

export default function NewBlogPostPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/admin/blog"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          <ChevronLeft size={14} />
          Back to posts
        </Link>
        <h1 className="mt-2 text-2xl font-bold text-gray-900">New post</h1>
      </div>
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <BlogPostForm action={createBlogPost} submitLabel="Create post" />
      </div>
    </div>
  );
}
