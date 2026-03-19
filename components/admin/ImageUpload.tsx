"use client";

import { useRef, useState } from "react";

import { Upload, X, Loader2 } from "lucide-react";

interface ImageUploadProps {
  name: string;           // hidden input name — submitted with form
  defaultValue?: string;  // existing image URL (for edit mode)
  label?: string;
}

export function ImageUpload({
  name,
  defaultValue,
  label = "Image",
}: ImageUploadProps) {
  const [url, setUrl] = useState<string>(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error ?? "Upload failed");
      } else {
        setUrl(json.url);
      }
    } catch {
      setError("Upload failed — check your network connection.");
    } finally {
      setUploading(false);
      // reset file input so the same file can be re-selected if needed
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>

      {/* Hidden input carries the URL in the form submission */}
      <input type="hidden" name={name} value={url} />

      {url ? (
        <div className="relative inline-block">
          {/* Plain img — this is an admin preview, no optimization needed */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Preview"
            className="rounded-md border border-gray-200 dark:border-gray-700 object-cover w-full max-w-xs aspect-video"
          />
          <button
            type="button"
            onClick={() => setUrl("")}
            className="absolute right-2 top-2 rounded-full bg-white dark:bg-gray-800 p-1 shadow hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X size={14} className="text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-md border-2 border-dashed border-gray-300 dark:border-gray-700 px-6 py-8 text-sm text-gray-500 dark:text-gray-400 hover:border-slate-400 dark:hover:border-slate-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          {uploading ? (
            <Loader2 size={20} className="animate-spin" />
          ) : (
            <Upload size={20} />
          )}
          <span>{uploading ? "Uploading…" : "Click to upload"}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">JPEG, PNG, WebP — max 5 MB</span>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="sr-only"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      )}

      {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}
    </div>
  );
}
