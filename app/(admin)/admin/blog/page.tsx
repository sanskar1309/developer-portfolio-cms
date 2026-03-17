import type { Metadata } from "next";

export const metadata: Metadata = { title: "Manage Blog", robots: { index: false, follow: false } };

export default function AdminBlogPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Blog Posts</h1>
      {/* TODO: blog post list table */}
    </div>
  );
}
