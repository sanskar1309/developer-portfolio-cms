import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  GithubIcon, LinkedinIcon, Mail, ArrowRight, ExternalLink,
  TwitterIcon, YoutubeIcon, Globe, Download,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/config";
import { ProjectCard } from "@/components/public/ProjectCard";
import { FadeIn } from "@/components/public/FadeIn";
import { HeroContent, HeroItem } from "@/components/public/HeroContent";
import { NeuralCanvasClient } from "@/components/public/NeuralCanvasClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
};

// ─── Shared content wrapper ───────────────────────────────────────────────────
function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mx-auto max-w-5xl px-6 ${className}`}>
      {children}
    </div>
  );
}

function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 text-xs font-semibold uppercase tracking-widest ${light ? "text-indigo-200" : "text-indigo-500 dark:text-indigo-400"}`}>
      {children}
    </p>
  );
}

function SectionHeading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : "text-zinc-900 dark:text-zinc-50"}`}>
      {children}
    </h2>
  );
}

// ─── Experience entry ─────────────────────────────────────────────────────────
function ExperienceEntry({
  role, company, startDate, endDate, location, description,
}: {
  role: string; company: string; startDate: Date; endDate: Date | null;
  location: string | null; description: string;
}) {
  const fmt = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", year: "numeric" });

  return (
    <div className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-indigo-500/20 dark:before:bg-indigo-400/20">
      <div className="absolute -left-[4.5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-indigo-500 dark:border-indigo-400 bg-white dark:bg-zinc-950" />
      <p className="font-medium text-zinc-900 dark:text-zinc-100">
        {role}{" "}
        <span className="font-normal text-zinc-600 dark:text-zinc-300">@ {company}</span>
      </p>
      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
        {fmt(startDate)} – {endDate ? fmt(endDate) : "Present"}
        {location && ` · ${location}`}
      </p>
      {(() => {
        const items = description
          .split("\n")
          .map((l) => l.replace(/^\s*[•\-*]\s*/, "").trim())
          .filter(Boolean);
        return items.length > 1 ? (
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {items.map((item, i) => (
              <li key={i} className="relative pl-4 before:absolute before:left-0 before:text-indigo-500 before:content-['•'] dark:before:text-indigo-400">
                {item}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{items[0] ?? description}</p>
        );
      })()}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function HomePage() {
  // No .catch() on these queries: if the DB fails during a background revalidation,
  // Next.js keeps serving the last good page instead of caching an empty one.
  const [projects, skills, experiences, admin, recentPosts] = await Promise.all([
    prisma.project.findMany({
      where: { published: true, featured: true },
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    }),
    prisma.skill.findMany({
      orderBy: [{ order: "asc" }],
    }),
    prisma.experience.findMany({
      orderBy: [{ order: "asc" }, { startDate: "desc" }],
    }),
    prisma.admin.findFirst({
      select: {
        profileImageUrl: true,
        name: true, headline: true, bio: true, contactEmail: true,
        github: true, linkedin: true, twitter: true,
        website: true, youtube: true, devto: true, bluesky: true,
        resumeUrl: true, aboutBio: true,
      },
    }),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      take: 3,
      select: { id: true, title: true, slug: true, excerpt: true, tags: true, publishedAt: true, coverImageUrl: true },
    }),
  ]);

  // ── Resolved profile values (DB → siteConfig fallback) ──────────────────────
  const name        = admin?.name         ?? siteConfig.name;
  const headline    = admin?.headline     ?? "Frontend Engineer";
  const bio         = admin?.bio          ?? null;
  const email       = admin?.contactEmail ?? siteConfig.email;
  const github      = admin?.github       ?? siteConfig.github;
  const linkedin    = admin?.linkedin     ?? siteConfig.linkedin;
  const twitter     = admin?.twitter      ?? null;
  const website     = admin?.website      ?? null;
  const youtube     = admin?.youtube      ?? null;
  const devto       = admin?.devto        ?? null;
  const bluesky     = admin?.bluesky      ?? null;

  // Split name into up to two visual lines (first word / rest)
  const [nameLine1, ...rest] = name.split(" ");
  const nameLine2 = rest.join(" ");

  const CATEGORY_ORDER = ["Frontend", "UI & Styling", "State Management", "Backend", "Database", "Tools & Architecture", "AI Tools", "DevOps", "Other"];

  const skillsByCategory = skills.reduce<Record<string, (typeof skills)[number][]>>((acc, skill) => {
    (acc[skill.category] ??= []).push(skill);
    return acc;
  }, {});

  const usedCategories = Object.keys(skillsByCategory);
  const sortedSkillCategories = [
    ...CATEGORY_ORDER.filter((c) => usedCategories.includes(c)),
    ...usedCategories.filter((c) => !CATEGORY_ORDER.includes(c)),
  ];

  return (
    <div>

      {/* ═══════════════════════════════════════════════════════════════════════
          HERO — full-height, gradient glows, animated entrance
      ══════════════════════════════════════════════════════════════════════════ */}
      <section id="hero" className="relative overflow-hidden -mt-20">
        {/* Neural network animation */}
        <NeuralCanvasClient />
        {/* Ambient glow — more visible in both modes */}
        <div aria-hidden className="pointer-events-none absolute -top-40 -left-20 h-[700px] w-[700px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/8 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-violet-500/8 dark:bg-violet-500/5 blur-3xl" />

        <Container className="relative flex min-h-screen flex-col justify-center py-16 pt-36">
          <div className="flex flex-col items-center gap-10 lg:flex-row-reverse lg:items-center lg:justify-between">
          {/* Profile image */}
          {admin?.profileImageUrl && (
            <div className="shrink-0">
              <div className="relative h-44 w-44 overflow-hidden rounded-full ring-4 ring-indigo-500/20 sm:h-56 sm:w-56 lg:h-80 lg:w-80">
                <Image
                  src={admin.profileImageUrl}
                  alt="Profile picture"
                  fill
                  sizes="(max-width: 640px) 176px, (max-width: 1024px) 224px, 320px"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}
          <HeroContent>
            <HeroItem>
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/8 px-3 py-1 text-xs font-medium text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
                {headline}
              </span>
            </HeroItem>

            <HeroItem>
              <h1 className="font-display mt-5 text-5xl font-bold tracking-tight sm:text-6xl lg:text-8xl">
                <span className="bg-gradient-to-br from-zinc-950 via-zinc-700 to-zinc-500 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
                  {nameLine1}
                </span>
                {nameLine2 && (
                  <>
                    <br />
                    <span className="bg-gradient-to-br from-zinc-950 via-zinc-700 to-zinc-500 dark:from-white dark:via-zinc-200 dark:to-zinc-400 bg-clip-text text-transparent">
                      {nameLine2}
                    </span>
                  </>
                )}
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                {bio ?? (
                  <>
                    I build scalable web products with{" "}
                    <strong className="font-semibold text-zinc-800 dark:text-zinc-200">Next.js</strong>,{" "}
                    <strong className="font-semibold text-zinc-800 dark:text-zinc-200">TypeScript</strong>,{" "}
                    and modern engineering practices — focused on clean architecture
                    and systems that are easy to reason about.
                  </>
                )}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#about"
                  className="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-500 hover:shadow-indigo-500/35 transition-all duration-200"
                >
                  View my work
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-transparent px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-zinc-600 hover:bg-white dark:hover:bg-zinc-800/50 transition-all duration-200"
                >
                  Read the blog
                </Link>
                {admin?.resumeUrl && (
                  <a
                    href={admin.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-transparent px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-zinc-600 hover:bg-white dark:hover:bg-zinc-800/50 transition-all duration-200"
                  >
                    <Download size={14} />
                    Resume
                  </a>
                )}
              </div>
            </HeroItem>

            <HeroItem>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                {github && (
                  <Link href={github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <GithubIcon size={15} />GitHub
                  </Link>
                )}
                {linkedin && (
                  <Link href={linkedin} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <LinkedinIcon size={15} />LinkedIn
                  </Link>
                )}
                {twitter && (
                  <Link href={twitter} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <TwitterIcon size={15} />X
                  </Link>
                )}
                {bluesky && (
                  <Link href={bluesky} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <Globe size={15} />Bluesky
                  </Link>
                )}
                {youtube && (
                  <Link href={youtube} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <YoutubeIcon size={15} />YouTube
                  </Link>
                )}
                {devto && (
                  <Link href={devto} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <Globe size={15} />Dev.to
                  </Link>
                )}
                {website && (
                  <Link href={website} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors">
                    <Globe size={15} />Website
                  </Link>
                )}
              </div>
            </HeroItem>
          </HeroContent>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          ABOUT — tinted section background (creates rhythm break from hero)
      ══════════════════════════════════════════════════════════════════════════ */}
      <div id="about" className="bg-zinc-50/90 dark:bg-transparent">
        <Container className="py-24">
          <FadeIn>
            <SectionLabel>About</SectionLabel>
            <SectionHeading>Who I am</SectionHeading>
          </FadeIn>

          <div className="mt-10 grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Left — bio + experience */}
            <div className="space-y-12">
              {admin?.aboutBio ? (
                <div
                  className="prose prose-sm dark:prose-invert max-w-none text-zinc-600 dark:text-zinc-300 prose-a:text-indigo-600 dark:prose-a:text-indigo-400 prose-strong:text-zinc-800 dark:prose-strong:text-zinc-200"
                  dangerouslySetInnerHTML={{ __html: admin.aboutBio }}
                />
              ) : (
                <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  <p>
                    I approach every project as a{" "}
                    <strong className="font-semibold text-zinc-800 dark:text-zinc-200">
                      product problem first
                    </strong>
                    . Before writing a line of code I want to understand who uses it,
                    why it needs to exist, and what &ldquo;done&rdquo; actually looks like — that
                    clarity tends to eliminate more complexity than any refactor ever will.
                  </p>
                  <p>
                    I&apos;m drawn to work that has real stakes: SaaS products with actual
                    users, systems that need to scale, codebases that other developers
                    will inherit. I like owning things end-to-end and I&apos;m comfortable
                    moving across the stack to get something shipped properly.
                  </p>
                  <p>
                    Outside of work I write on my{" "}
                    <Link href="/blog" className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:no-underline">
                      blog
                    </Link>
                    {" "}— mostly to pressure-test whether I actually understand what I
                    think I understand.
                  </p>
                </div>
              )}

              {experiences.length > 0 && (
                <div>
                  <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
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
                {sortedSkillCategories.map((category) => { const items = skillsByCategory[category]; return (
                  <div key={category}>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                      {category}
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <li
                          key={skill.id}
                          className="inline-flex items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300 before:h-1 before:w-1 before:shrink-0 before:rounded-full before:bg-indigo-500 before:dark:bg-indigo-400"
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ); })}
              </div>
            )}
          </div>
        </Container>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          PROJECTS — elevated white panel
      ══════════════════════════════════════════════════════════════════════════ */}
      <div id="projects" className="border-y border-zinc-200/80 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/60 backdrop-blur-sm">
        <Container className="py-24">
          <FadeIn>
            <SectionLabel>Work</SectionLabel>
            <div className="flex items-end justify-between mb-12">
              <SectionHeading>Featured Projects</SectionHeading>
              <Link
                href="/work"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                All work <ArrowRight size={13} />
              </Link>
            </div>
          </FadeIn>

          {projects.length === 0 ? (
            <p className="text-zinc-500 dark:text-zinc-400">Projects coming soon.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <FadeIn key={project.id} delay={i * 0.08}>
                  <ProjectCard project={project} priority={i === 0} />
                </FadeIn>
              ))}
            </div>
          )}

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              All work <ArrowRight size={13} />
            </Link>
          </div>
        </Container>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          BLOG — latest posts teaser
      ══════════════════════════════════════════════════════════════════════════ */}
      {recentPosts.length > 0 && (
        <div id="blog" className="bg-zinc-50/90 dark:bg-transparent">
          <Container className="py-24">
            <FadeIn>
              <SectionLabel>Writing</SectionLabel>
              <div className="flex items-end justify-between mb-12">
                <SectionHeading>From the blog</SectionHeading>
                <Link
                  href="/blog"
                  className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  All posts <ArrowRight size={13} />
                </Link>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post, i) => (
                <FadeIn key={post.id} delay={i * 0.08}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex flex-col rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 overflow-hidden hover:border-indigo-300 dark:hover:border-zinc-700 transition-colors"
                  >
                    {post.coverImageUrl && (
                      <div className="relative h-44 w-full overflow-hidden">
                        <Image
                          src={post.coverImageUrl}
                          alt={post.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex flex-col flex-1 p-5">
                      {post.tags.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-2 py-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="mt-auto pt-4 flex items-center justify-between">
                        {post.publishedAt && (
                          <time className="text-xs text-zinc-500 dark:text-zinc-400">
                            {post.publishedAt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </time>
                        )}
                        <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                          Read <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>

            <div className="mt-10 text-center sm:hidden">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                All posts <ArrowRight size={13} />
              </Link>
            </div>
          </Container>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════
          CONTACT — soft tinted CTA (blends from About, avoids colour shock)
      ══════════════════════════════════════════════════════════════════════════ */}
      <div
        id="contact"
        className="relative overflow-hidden border-t border-indigo-100 dark:border-zinc-800/60 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/60 dark:from-zinc-900 dark:via-zinc-900 dark:to-indigo-950/80"
      >
        {/* Decorative glows — visible in both modes */}
        <div aria-hidden className="pointer-events-none absolute -top-32 right-0 h-[400px] w-[400px] rounded-full bg-indigo-400/8 dark:bg-indigo-500/6 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-[320px] w-[320px] rounded-full bg-violet-400/8 dark:bg-violet-500/6 blur-3xl" />

        <FadeIn>
          <Container className="relative py-28 text-center">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
              Let&apos;s build something.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base text-zinc-600 dark:text-zinc-300">
              Open to interesting projects, roles, and technical conversations.
            </p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:flex-wrap">
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition-colors"
                >
                  <Mail size={15} />
                  {email}
                </a>
              )}
              {github && (
                <Link href={github} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 dark:hover:border-zinc-600 transition-colors"
                >
                  <GithubIcon size={15} />GitHub<ExternalLink size={11} className="text-zinc-500 dark:text-zinc-400" />
                </Link>
              )}
              {linkedin && (
                <Link href={linkedin} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 dark:hover:border-zinc-600 transition-colors"
                >
                  <LinkedinIcon size={15} />LinkedIn<ExternalLink size={11} className="text-zinc-500 dark:text-zinc-400" />
                </Link>
              )}
              {twitter && (
                <Link href={twitter} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 dark:hover:border-zinc-600 transition-colors"
                >
                  <TwitterIcon size={15} />X<ExternalLink size={11} className="text-zinc-500 dark:text-zinc-400" />
                </Link>
              )}
              {website && (
                <Link href={website} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-6 py-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:border-indigo-300 dark:hover:border-zinc-600 transition-colors"
                >
                  <Globe size={15} />Website<ExternalLink size={11} className="text-zinc-500 dark:text-zinc-400" />
                </Link>
              )}
            </div>
          </Container>
        </FadeIn>
      </div>

    </div>
  );
}
