import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@/app/generated/prisma/client";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:border-indigo-300/70 dark:hover:border-indigo-500/30 hover:shadow-[0_8px_28px_rgba(0,0,0,0.10),0_0_0_1px_rgba(99,102,241,0.12)] dark:hover:shadow-[0_0_32px_rgba(99,102,241,0.08)] transition-all duration-300">
      {project.imageUrl && (
        <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-indigo-950/0 group-hover:bg-indigo-950/10 transition-colors duration-300" />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={`/projects/${project.slug}`}>
          <h3 className="font-display font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400 transition-colors">
            {project.title}
          </h3>
        </Link>

        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-block rounded-md border border-indigo-500/15 bg-indigo-500/8 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <Github size={13} />
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <ExternalLink size={13} />
              Live
            </a>
          )}
          {project.content && (
            <Link
              href={`/projects/${project.slug}`}
              className="ml-auto text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
            >
              Case study →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
