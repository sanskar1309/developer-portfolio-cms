import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Plus, Pencil } from "lucide-react";
import { deleteBlogPost } from "@/actions/blog";

export const metadata: Metadata = {
  title: "Blog Posts",
  robots: { index: false, follow: false },
};

export default async function AdminBlogPage() {
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Blog Posts</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{posts.length} total</p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary flex items-center gap-1.5">
          <Plus size={14} />
          New post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 dark:border-gray-700 py-16 text-center text-sm text-gray-400 dark:text-gray-500">
          No posts yet.{" "}
          <Link href="/admin/blog/new" className="underline hover:text-gray-600 dark:hover:text-gray-300">
            Write the first one.
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50 text-left text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-3 py-3 sm:px-5">Title</th>
                <th className="px-3 py-3 sm:px-5 hidden sm:table-cell">Tags</th>
                <th className="px-3 py-3 sm:px-5">Status</th>
                <th className="px-3 py-3 sm:px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  <td className="px-3 py-3 sm:px-5 font-medium text-gray-900 dark:text-gray-100">
                    <span className="block max-w-45 truncate sm:max-w-none">{post.title}</span>
                  </td>
                  <td className="px-3 py-3 sm:px-5 hidden sm:table-cell text-gray-500 dark:text-gray-400">
                    {post.tags.slice(0, 3).join(", ") || "—"}
                  </td>
                  <td className="px-3 py-3 sm:px-5">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                        post.published
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-3 py-3 sm:px-5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/blog/${post.id}/edit`}
                        className="inline-flex items-center gap-1 rounded px-2.5 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <Pencil size={12} />
                        Edit
                      </Link>
                      <form
                        action={async () => {
                          "use server";
                          await deleteBlogPost(post.id);
                        }}
                      >
                        <button type="submit" className="btn-danger text-xs px-2.5 py-1.5">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
