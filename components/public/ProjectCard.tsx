import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@/app/generated/prisma/client";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/60 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-indigo-300/70 dark:hover:border-indigo-500/40 hover:shadow-[0_8px_32px_rgba(99,102,241,0.15),inset_0_1px_0_rgba(255,255,255,0.8)] dark:hover:shadow-[0_8px_32px_rgba(99,102,241,0.15),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300">
      {project.imageUrl && (
        <div className="relative aspect-video overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Subtle overlay on hover */}
          <div className="absolute inset-0 bg-indigo-950/0 group-hover:bg-indigo-950/10 transition-colors duration-300" />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={`/work/${project.slug}`}>
          <h3 className="font-display font-semibold text-zinc-900 group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-400 transition-colors">
            {project.title}
          </h3>
        </Link>

        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
          {project.description}
        </p>

        {/* Tech stack tags */}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-block rounded-md border border-indigo-500/15 bg-indigo-500/8 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="inline-block rounded-md border border-zinc-300/40 bg-zinc-100/60 dark:bg-zinc-700/40 dark:border-zinc-600/40 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 border-t border-black/5 dark:border-white/10 pt-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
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
              className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              <ExternalLink size={13} />
              Live
            </a>
          )}
          {project.content && (
            <Link
              href={`/work/${project.slug}`}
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
