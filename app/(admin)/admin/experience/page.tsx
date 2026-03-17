import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ExperienceManager } from "@/components/admin/ExperienceManager";

export const metadata: Metadata = {
  title: "Experience",
  robots: { index: false, follow: false },
};

export default async function AdminExperiencePage() {
  const experiences = await prisma.experience.findMany({
    orderBy: [{ order: "asc" }, { startDate: "desc" }],
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Experience</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{experiences.length} entries</p>
      </div>
      <ExperienceManager experiences={experiences} />
    </div>
  );
}
