import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { SkillsManager } from "@/components/admin/SkillsManager";

export const metadata: Metadata = {
  title: "Skills",
  robots: { index: false, follow: false },
};

export default async function AdminSkillsPage() {
  const skills = await prisma.skill.findMany({
    orderBy: [{ category: "asc" }, { order: "asc" }],
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Skills</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{skills.length} total</p>
      </div>
      <SkillsManager skills={skills} />
    </div>
  );
}
