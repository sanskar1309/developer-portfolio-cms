import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { FolderKanban, FileText, Wrench, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const [projectCount, postCount, skillCount, experienceCount] = await Promise.all([
    prisma.project.count(),
    prisma.blogPost.count(),
    prisma.skill.count(),
    prisma.experience.count(),
  ]);

  const stats = [
    {
      label: "Projects",
      value: projectCount,
      href: "/admin/projects",
      icon: FolderKanban,
    },
    {
      label: "Blog Posts",
      value: postCount,
      href: "/admin/blog",
      icon: FileText,
    },
    {
      label: "Skills",
      value: skillCount,
      href: "/admin/skills",
      icon: Wrench,
    },
    {
      label: "Experience",
      value: experienceCount,
      href: "/admin/experience",
      icon: Briefcase,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Overview of your portfolio content
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</span>
              <Icon size={16} className="text-gray-400 dark:text-gray-500" />
            </div>
            <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-gray-50">{value}</p>
          </Link>
        ))}
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Quick actions</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/admin/projects/new" className="btn-primary text-xs px-3 py-1.5">
            + New project
          </Link>
          <Link href="/admin/blog/new" className="btn-primary text-xs px-3 py-1.5">
            + New post
          </Link>
        </div>
      </div>
    </div>
  );
}
