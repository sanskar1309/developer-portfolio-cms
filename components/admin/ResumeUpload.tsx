"use client";

import { useRef, useState } from "react";
import { Upload, FileText, X, Loader2 } from "lucide-react";

interface ResumeUploadProps {
  name: string;
  defaultValue?: string;
}

export function ResumeUpload({ name, defaultValue }: ResumeUploadProps) {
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

      const res = await fetch("/api/upload-resume", { method: "POST", body: formData });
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
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  // Extract filename from URL for display
  const displayName = url ? decodeURIComponent(url.split("/").pop() ?? "resume.pdf") : null;

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Resume (PDF)
      </span>

      <input type="hidden" name={name} value={url} />

      {url ? (
        <div className="flex items-center gap-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 px-4 py-3">
          <FileText size={18} className="shrink-0 text-indigo-500" />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 truncate text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {displayName}
          </a>
          <button
            type="button"
            onClick={() => setUrl("")}
            className="shrink-0 rounded-full p-1 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <X size={14} className="text-gray-500 dark:text-gray-400" />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-md border-2 border-dashed border-gray-300 dark:border-gray-700 px-6 py-8 text-sm text-gray-500 dark:text-gray-400 hover:border-slate-400 dark:hover:border-slate-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
          {uploading ? (
            <Loader2 size={20} className="animate-spin" />
          ) : (
            <Upload size={20} />
          )}
          <span>{uploading ? "Uploading…" : "Click to upload PDF"}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">PDF only — max 10 MB</span>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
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
