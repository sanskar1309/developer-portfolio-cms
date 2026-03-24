import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ProjectCard } from "@/components/public/ProjectCard";
import { FadeIn } from "@/components/public/FadeIn";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description: "A collection of projects I've built — SaaS products, tooling, and open source.",
};

export default async function WorkPage() {
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <FadeIn>
        <header className="mb-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
            Work
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            All Projects
          </h1>
          <p className="mt-3 text-zinc-500 dark:text-zinc-400">
            Things I&apos;ve built — from SaaS products and ERP systems to personal tools.
          </p>
        </header>
      </FadeIn>

      {projects.length === 0 ? (
        <p className="text-zinc-400 dark:text-zinc-500">No projects published yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <FadeIn key={project.id} delay={i * 0.06}>
              <ProjectCard project={project} priority={i === 0} />
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
