"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { ImageUpload } from "./ImageUpload";
import type { Project } from "@/app/generated/prisma/client";

interface ProjectFormProps {
  action: (prevState: string | null, formData: FormData) => Promise<string | null>;
  defaultValues?: Partial<Project>;
  submitLabel?: string;
}

export function ProjectForm({
  action,
  defaultValues,
  submitLabel = "Save project",
}: ProjectFormProps) {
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
            placeholder="Developer Portfolio CMS"
          />
        </div>

        {/* Description */}
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Short description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={3}
            defaultValue={defaultValues?.description}
            className="input-field resize-none"
            placeholder="A brief summary shown on the projects list."
          />
        </div>

        {/* Tech stack */}
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="techStack" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Tech stack <span className="text-red-500">*</span>
          </label>
          <input
            id="techStack"
            name="techStack"
            required
            defaultValue={defaultValues?.techStack?.join(", ")}
            className="input-field"
            placeholder="Next.js, TypeScript, Prisma, PostgreSQL"
          />
          <p className="text-xs text-gray-400 dark:text-gray-500">Comma-separated list</p>
        </div>

        {/* GitHub URL */}
        <div className="space-y-1">
          <label htmlFor="githubUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            GitHub URL
          </label>
          <input
            id="githubUrl"
            name="githubUrl"
            type="url"
            defaultValue={defaultValues?.githubUrl ?? ""}
            className="input-field"
            placeholder="https://github.com/..."
          />
        </div>

        {/* Live URL */}
        <div className="space-y-1">
          <label htmlFor="liveUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Live URL
          </label>
          <input
            id="liveUrl"
            name="liveUrl"
            type="url"
            defaultValue={defaultValues?.liveUrl ?? ""}
            className="input-field"
            placeholder="https://..."
          />
        </div>

        {/* Order */}
        <div className="space-y-1">
          <label htmlFor="order" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Display order
          </label>
          <input
            id="order"
            name="order"
            type="number"
            min={0}
            defaultValue={defaultValues?.order ?? 0}
            className="input-field"
          />
          <p className="text-xs text-gray-400 dark:text-gray-500">Lower number = shown first</p>
        </div>

        {/* Flags */}
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={defaultValues?.featured}
              className="h-4 w-4 rounded border-gray-300 dark:border-gray-600 accent-slate-800 dark:accent-slate-300"
            />
            Featured
          </label>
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

        {/* Image upload */}
        <div className="sm:col-span-2">
          <ImageUpload
            name="imageUrl"
            defaultValue={defaultValues?.imageUrl ?? ""}
            label="Project image"
          />
        </div>

        {/* Case study content */}
        <div className="sm:col-span-2 space-y-1">
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Case study content{" "}
            <span className="text-xs text-gray-400 dark:text-gray-500">(Markdown — optional)</span>
          </label>
          <textarea
            id="content"
            name="content"
            rows={12}
            defaultValue={defaultValues?.content ?? ""}
            className="input-field resize-y font-mono text-xs"
            placeholder="## Problem&#10;&#10;Describe the technical challenge…"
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
        <Link href="/admin/projects" className="btn-ghost">
          Cancel
        </Link>
      </div>
    </form>
  );
}
