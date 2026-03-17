import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Mail, ArrowRight, ExternalLink } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/config";
import { ProjectCard } from "@/components/public/ProjectCard";
import { FadeIn } from "@/components/public/FadeIn";
import { HeroContent, HeroItem } from "@/components/public/HeroContent";

export const metadata: Metadata = {
  title: "Sanskar Maharwade | Full Stack Developer",
  description: siteConfig.description,
};

// ─── Section wrapper ────────────────────────────────────────────────────────────
function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-5xl px-6 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-50">{children}</h2>
  );
}

// ─── Skill level bar ────────────────────────────────────────────────────────────
function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-gray-700 dark:text-gray-300">{name}</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className={`h-1.5 w-4 rounded-full ${n <= level ? "bg-gray-800 dark:bg-gray-200" : "bg-gray-200 dark:bg-gray-700"}`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Experience entry ───────────────────────────────────────────────────────────
function ExperienceEntry({
  role,
  company,
  startDate,
  endDate,
  location,
  description,
}: {
  role: string;
  company: string;
  startDate: Date;
  endDate: Date | null;
  location: string | null;
  description: string;
}) {
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", year: "numeric" });

  return (
    <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-gray-200 dark:before:bg-gray-700">
      <div className="absolute -left-1 top-2 h-2.5 w-2.5 rounded-full border-2 border-gray-900 dark:border-gray-400 bg-white dark:bg-gray-950" />
      <p className="font-semibold text-gray-900 dark:text-gray-100">
        {role}{" "}
        <span className="font-normal text-gray-500 dark:text-gray-400">@ {company}</span>
      </p>
      <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
        {fmt(startDate)} – {endDate ? fmt(endDate) : "Present"}
        {location && ` · ${location}`}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">{description}</p>
    </div>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────────
export default async function HomePage() {
  const [projects, skills, experiences] = await Promise.all([
    prisma.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
    }),
    prisma.skill.findMany({
      orderBy: [{ category: "asc" }, { order: "asc" }],
    }),
    prisma.experience.findMany({
      orderBy: [{ order: "asc" }, { startDate: "desc" }],
    }),
  ]);

  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((acc, skill) => {
    (acc[skill.category] ??= []).push(skill);
    return acc;
  }, {});

  return (
    <div className="divide-y divide-gray-100 dark:divide-gray-800">

      {/* ── Hero ──────────────────────────────────────────────────────────────── */}
      <Section id="hero" className="flex min-h-[calc(100vh-3.5rem)] flex-col justify-center py-24">
        <HeroContent>
          <HeroItem>
            <SectionLabel>Full Stack Developer</SectionLabel>
          </HeroItem>

          <HeroItem>
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-7xl">
              Sanskar<br />Maharwade
            </h1>
          </HeroItem>

          <HeroItem>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500 dark:text-gray-400">
              I build scalable web products with{" "}
              <strong className="font-medium text-gray-800 dark:text-gray-200">Next.js</strong>,{" "}
              <strong className="font-medium text-gray-800 dark:text-gray-200">TypeScript</strong>, and
              modern engineering practices — with a focus on clean architecture and
              systems that are easy to reason about.
            </p>
          </HeroItem>

          <HeroItem>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-gray-900 dark:bg-gray-50 px-5 py-2.5 text-sm font-medium text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors"
              >
                View my work
                <ArrowRight size={14} />
              </a>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Read the blog
              </Link>
            </div>
          </HeroItem>

          <HeroItem>
            <div className="mt-8 flex items-center gap-5">
              <Link
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              >
                <Github size={15} />
                GitHub
              </Link>
              <Link
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              >
                <Linkedin size={15} />
                LinkedIn
              </Link>
            </div>
          </HeroItem>
        </HeroContent>
      </Section>

      {/* ── Projects ──────────────────────────────────────────────────────────── */}
      <Section id="projects" className="py-24">
        <FadeIn>
          <SectionLabel>Work</SectionLabel>
          <div className="flex items-end justify-between mb-10">
            <SectionHeading>Projects</SectionHeading>
          </div>
        </FadeIn>

        {projects.length === 0 ? (
          <p className="text-gray-400 dark:text-gray-500">Projects coming soon.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <FadeIn key={project.id} delay={i * 0.08}>
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        )}
      </Section>

      {/* ── About ─────────────────────────────────────────────────────────────── */}
      <Section id="about" className="py-24">
        <FadeIn>
          <SectionLabel>About</SectionLabel>
          <SectionHeading>Who I am</SectionHeading>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-16 lg:grid-cols-2">
          {/* Left — bio + experience */}
          <div className="space-y-12">
            <div className="space-y-4 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              <p>
                I'm a Full Stack Developer who thinks about software as a product
                problem first. My goal is always to understand{" "}
                <em>why</em> something is being built before deciding <em>how</em>.
              </p>
              <p>
                My primary stack is{" "}
                <strong className="text-gray-800 dark:text-gray-200">Next.js + TypeScript + PostgreSQL</strong>.
                I've built everything from CMS-backed portfolio sites to internal
                tooling and REST APIs.
              </p>
              <p>
                I document what I learn on my{" "}
                <Link href="/blog" className="text-gray-900 dark:text-gray-100 underline hover:no-underline">
                  blog
                </Link>{" "}
                — writing forces me to think clearly about what I actually understand.
              </p>
            </div>

            {experiences.length > 0 && (
              <div>
                <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                  Experience
                </p>
                <div className="space-y-8">
                  {experiences.map((exp) => (
                    <ExperienceEntry
                      key={exp.id}
                      role={exp.role}
                      company={exp.company}
                      startDate={exp.startDate}
                      endDate={exp.endDate}
                      location={exp.location}
                      description={exp.description}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — skills */}
          {skills.length > 0 && (
            <div className="space-y-8">
              {Object.entries(skillsByCategory).map(([category, items]) => (
                <div key={category}>
                  <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                    {category}
                  </p>
                  <div className="space-y-3">
                    {items.map((skill) => (
                      <SkillBar key={skill.id} name={skill.name} level={skill.level} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* ── Contact ───────────────────────────────────────────────────────────── */}
      <Section id="contact" className="py-24">
        <FadeIn>
          <SectionLabel>Contact</SectionLabel>
          <SectionHeading>Let's talk</SectionHeading>
        </FadeIn>
        <p className="mt-3 max-w-md text-sm text-gray-500 dark:text-gray-400">
          Open to interesting projects, roles, and technical conversations.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-5 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm hover:shadow-md transition-shadow"
          >
            <Mail size={15} className="text-gray-400" />
            {siteConfig.email}
          </a>
          <Link
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-5 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm hover:shadow-md transition-shadow"
          >
            <Github size={15} className="text-gray-400" />
            GitHub
            <ExternalLink size={11} className="text-gray-300 dark:text-gray-600" />
          </Link>
          <Link
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-5 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm hover:shadow-md transition-shadow"
          >
            <Linkedin size={15} className="text-gray-400" />
            LinkedIn
            <ExternalLink size={11} className="text-gray-300 dark:text-gray-600" />
          </Link>
        </div>
      </Section>

    </div>
  );
}
