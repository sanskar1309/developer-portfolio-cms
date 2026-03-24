"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { ResumeUpload } from "@/components/admin/ResumeUpload";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { Admin } from "@/app/generated/prisma/client";

type ProfileData = Pick<
  Admin,
  | "profileImageUrl"
  | "name"
  | "headline"
  | "bio"
  | "contactEmail"
  | "github"
  | "linkedin"
  | "twitter"
  | "website"
  | "youtube"
  | "devto"
  | "bluesky"
  | "resumeUrl"
  | "aboutBio"
>;

interface ProfileFormProps {
  action: (prevState: string | null, formData: FormData) => Promise<string | null>;
  defaults: Partial<ProfileData>;
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  textarea,
  rows,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  placeholder?: string;
  textarea?: boolean;
  rows?: number;
  type?: string;
}) {
  const cls = "input-field w-full";
  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={rows ?? 4}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className={`${cls} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className={cls}
        />
      )}
    </div>
  );
}


export function ProfileForm({ action, defaults }: ProfileFormProps) {
  const [error, formAction, isPending] = useActionState(action, null);
  const [saved, setSaved] = useState(false);
  const prevPending = useRef(false);

  // Show "Saved" when isPending flips from true → false with no error
  useEffect(() => {
    if (prevPending.current && !isPending && !error) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSaved(true);
      const t = setTimeout(() => setSaved(false), 3000);
      return () => clearTimeout(t);
    }
    prevPending.current = isPending;
  }, [isPending, error]);

  return (
    <form action={formAction} className="space-y-8">
      {error && (
        <p className="rounded-md bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      {saved && (
        <p className="flex items-center gap-2 rounded-md bg-green-50 dark:bg-green-900/20 px-4 py-3 text-sm text-green-700 dark:text-green-400">
          <CheckCircle size={15} /> Saved — changes will appear on the public site.
        </p>
      )}

      {/* ── Profile photo ──────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Photo
        </h2>
        <ImageUpload
          name="profileImageUrl"
          defaultValue={defaults.profileImageUrl ?? ""}
          label="Profile / Hero picture"
        />
      </section>

      {/* ── Resume ─────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Resume
        </h2>
        <ResumeUpload name="resumeUrl" defaultValue={defaults.resumeUrl ?? ""} />
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Uploaded PDF will appear as a &ldquo;Download Resume&rdquo; button on the public hero section.
        </p>
      </section>

      {/* ── Identity ───────────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Identity
        </h2>
        <Field
          label="Full name"
          name="name"
          defaultValue={defaults.name}
          placeholder="Sanskar Maharwade"
        />
        <Field
          label="Headline"
          name="headline"
          defaultValue={defaults.headline}
          placeholder="Full Stack Developer"
        />
        <Field
          label="Bio"
          name="bio"
          defaultValue={defaults.bio}
          placeholder="I build scalable web products with Next.js, TypeScript, and modern engineering practices…"
          textarea
        />
        <div className="space-y-1">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            About bio
          </label>
          <RichTextEditor name="aboutBio" defaultValue={defaults.aboutBio ?? ""} />
        </div>
        <Field
          label="Contact email (public)"
          name="contactEmail"
          type="email"
          defaultValue={defaults.contactEmail}
          placeholder="hello@yoursite.dev"
        />
      </section>

      {/* ── Social links ───────────────────────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
          Social links
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field
            label="GitHub"
            name="github"
            type="url"
            defaultValue={defaults.github}
            placeholder="https://github.com/username"
          />
          <Field
            label="LinkedIn"
            name="linkedin"
            type="url"
            defaultValue={defaults.linkedin}
            placeholder="https://linkedin.com/in/username"
          />
          <Field
            label="X / Twitter"
            name="twitter"
            type="url"
            defaultValue={defaults.twitter}
            placeholder="https://x.com/username"
          />
          <Field
            label="Bluesky"
            name="bluesky"
            type="url"
            defaultValue={defaults.bluesky}
            placeholder="https://bsky.app/profile/username"
          />
          <Field
            label="Website / Blog"
            name="website"
            type="url"
            defaultValue={defaults.website}
            placeholder="https://yoursite.dev"
          />
          <Field
            label="YouTube"
            name="youtube"
            type="url"
            defaultValue={defaults.youtube}
            placeholder="https://youtube.com/@channel"
          />
          <Field
            label="Dev.to"
            name="devto"
            type="url"
            defaultValue={defaults.devto}
            placeholder="https://dev.to/username"
          />
        </div>
      </section>

      <button
        type="submit"
        disabled={isPending}
        className="btn-primary flex items-center gap-2"
      >
        {isPending && <Loader2 size={14} className="animate-spin" />}
        {isPending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
