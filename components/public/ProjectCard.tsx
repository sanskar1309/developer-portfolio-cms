import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import type { Project } from "@/app/generated/prisma/client";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900 transition-shadow">
      {project.imageUrl && (
        <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={`/projects/${project.slug}`}>
          <h3 className="font-semibold text-gray-900 hover:text-gray-600 dark:text-gray-50 dark:hover:text-gray-300 transition-colors">
            {project.title}
          </h3>
        </Link>

        <p className="line-clamp-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-block rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-gray-100 pt-3 dark:border-gray-800">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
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
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
            >
              <ExternalLink size={13} />
              Live
            </a>
          )}
          {project.content && (
            <Link
              href={`/projects/${project.slug}`}
              className="ml-auto text-xs font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100 transition-colors"
            >
              Case study →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
