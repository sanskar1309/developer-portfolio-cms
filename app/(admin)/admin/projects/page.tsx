import type { Metadata } from "next";

export const metadata: Metadata = { title: "Manage Projects", robots: { index: false, follow: false } };

export default function AdminProjectsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Projects</h1>
      {/* TODO: project list table with edit/delete actions */}
    </div>
  );
}
