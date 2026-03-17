import type { Metadata } from "next";

export const metadata: Metadata = { title: "Manage Skills", robots: { index: false, follow: false } };

export default function AdminSkillsPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Skills</h1>
      {/* TODO: skills list with inline editing */}
    </div>
  );
}
