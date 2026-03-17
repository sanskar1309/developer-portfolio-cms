"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { ImageUpload } from "./ImageUpload";
import type { BlogPost } from "@/app/generated/prisma/client";

interface BlogPostFormProps {
  action: (prevState: string | null, formData: FormData) => Promise<string | null>;
  defaultValues?: Partial<BlogPost>;
  submitLabel?: string;
}

export function BlogPostForm({
  action,
  defaultValues,
  submitLabel = "Save post",
}: BlogPostFormProps) {
  const [error, formAction, isPending] = useActionState(action, null);

  return (
    <form action={formAction} className="space-y-6">
      {error && (
        <p className="rounded-md bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Title */}
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={defaultValues?.title}
            className="input-field"
            placeholder="How I built a CMS with Next.js"
          />
        </div>

        {/* Excerpt */}
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Excerpt
          </label>
          <textarea
            id="excerpt"
            name="excerpt"
            rows={2}
            defaultValue={defaultValues?.excerpt ?? ""}
            className="input-field resize-none"
            placeholder="A short summary shown on the blog listing page."
          />
        </div>

        {/* Tags */}
        <div className="space-y-1">
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Tags
          </label>
          <input
            id="tags"
            name="tags"
            defaultValue={defaultValues?.tags?.join(", ")}
            className="input-field"
            placeholder="Next.js, TypeScript, CMS"
          />
          <p className="text-xs text-gray-400 dark:text-gray-500">Comma-separated</p>
        </div>

        {/* Published */}
        <div className="flex items-end pb-1">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              name="published"
              defaultChecked={defaultValues?.published}
              className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 accent-slate-800 dark:accent-slate-300"
            />
            Published
          </label>
        </div>

        {/* Cover image */}
        <div className="sm:col-span-2">
          <ImageUpload
            name="coverImageUrl"
            defaultValue={defaultValues?.coverImageUrl ?? ""}
            label="Cover image"
          />
        </div>

        {/* Content */}
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Content <span className="text-red-500">*</span>{" "}
            <span className="text-xs text-gray-400 dark:text-gray-500">(Markdown)</span>
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={20}
            defaultValue={defaultValues?.content ?? ""}
            className="input-field resize-y font-mono text-xs"
            placeholder="# Introduction&#10;&#10;Write your article here in Markdown…"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary flex items-center gap-2"
        >
          {isPending && <Loader2 size={14} className="animate-spin" />}
          {isPending ? "Saving…" : submitLabel}
        </button>
        <Link href="/admin/blog" className="btn-ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
