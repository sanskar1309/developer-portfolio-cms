import type { Metadata } from "next";

export const metadata: Metadata = { title: "Manage Experience", robots: { index: false, follow: false } };

export default function AdminExperiencePage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Experience</h1>
      {/* TODO: experience timeline list */}
    </div>
  );
}
