import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL ?? process.env.DIRECT_URL ?? "",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // ── Admin ──────────────────────────────────────────────────────────────────
  const email = process.env.ADMIN_EMAIL ?? "admin@example.com";
  const password = process.env.ADMIN_PASSWORD ?? "changeme123";

  const existing = await prisma.admin.findUnique({ where: { email } });
  if (!existing) {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.admin.create({ data: { email, passwordHash } });
    console.log(`✓ Admin created: ${email}`);
  } else {
    console.log(`  Admin ${email} already exists — skipping.`);
  }

  // ── Skills ─────────────────────────────────────────────────────────────────
  const skills = [
    // Frontend
    { name: "Next.js", category: "Frontend", level: 5, order: 1 },
    { name: "React", category: "Frontend", level: 5, order: 2 },
    { name: "TypeScript", category: "Frontend", level: 5, order: 3 },
    { name: "Tailwind CSS", category: "Frontend", level: 4, order: 4 },
    // Backend
    { name: "Node.js", category: "Backend", level: 4, order: 1 },
    { name: "PostgreSQL", category: "Backend", level: 4, order: 2 },
    { name: "Prisma", category: "Backend", level: 5, order: 3 },
    { name: "REST APIs", category: "Backend", level: 5, order: 4 },
    // DevOps & Tools
    { name: "Docker", category: "DevOps", level: 3, order: 1 },
    { name: "Git", category: "DevOps", level: 5, order: 2 },
    { name: "Supabase", category: "DevOps", level: 4, order: 3 },
    { name: "Vercel", category: "DevOps", level: 4, order: 4 },
  ];

  for (const skill of skills) {
    const exists = await prisma.skill.findFirst({
      where: { name: skill.name, category: skill.category },
    });
    if (!exists) {
      await prisma.skill.create({ data: skill });
      console.log(`✓ Skill: ${skill.name}`);
    }
  }

  // ── Experience ─────────────────────────────────────────────────────────────
  const experiences = [
    {
      company: "Ranium Systems",
      role: "Full Stack Developer",
      description:
        "Built and maintained internal tools, REST APIs, and client-facing web applications using Laravel, React, and PostgreSQL. Led frontend architecture decisions and mentored junior developers.",
      startDate: new Date("2022-06-01"),
      endDate: null,
      location: "Nagpur, India",
      order: 1,
    },
    {
      company: "Freelance",
      role: "Web Developer",
      description:
        "Delivered custom CMS-backed websites and e-commerce solutions for small businesses. Focused on performance, SEO, and clean, maintainable code.",
      startDate: new Date("2021-01-01"),
      endDate: new Date("2022-05-31"),
      location: "Remote",
      order: 2,
    },
  ];

  for (const exp of experiences) {
    const exists = await prisma.experience.findFirst({
      where: { company: exp.company, role: exp.role },
    });
    if (!exists) {
      await prisma.experience.create({ data: exp });
      console.log(`✓ Experience: ${exp.role} @ ${exp.company}`);
    }
  }

  // ── Projects ───────────────────────────────────────────────────────────────
  const projects = [
    {
      title: "Developer Portfolio CMS",
      slug: "developer-portfolio-cms",
      description:
        "A self-hosted headless CMS powering this portfolio site. Admin dashboard with full CRUD, image uploads to Supabase Storage, and a public Next.js frontend with dark mode and animations.",
      content: `## Overview

A full-stack portfolio CMS built from scratch with Next.js App Router, Prisma, and Supabase. The admin dashboard is protected by NextAuth and lets me manage projects, blog posts, skills, and experience — all reflected instantly on the public site.

## Technical decisions

- **App Router** — Server components for zero-JS data fetching on the public side, keeping the bundle tiny.
- **Prisma + Supabase** — PgBouncer pooling for serverless edge functions with a direct URL for migrations only.
- **NextAuth 5 beta** — JWT sessions, edge-compatible config, credentials provider backed by bcrypt hashes.
- **Supabase Storage** — Uploaded images served via CDN with UUID filenames to avoid collisions.

## Key features

- Dark mode (system-aware + toggle)
- Framer Motion page and section animations
- Dynamic OG images per project and blog post
- Markdown content with syntax-highlighted code blocks`,
      techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "NextAuth", "Tailwind CSS"],
      githubUrl: "https://github.com/ranium/developer-portfolio-cms",
      liveUrl: null,
      featured: true,
      order: 1,
      published: true,
    },
    {
      title: "Trackr",
      slug: "trackr",
      description:
        "A team-based time tracking and billing application. Manage clients, projects, timelogs, invoices, and monthly performance ratings — all scoped to a team workspace.",
      content: `## Overview

Trackr is an internal SaaS tool for tracking billable hours, managing client projects, and generating invoices. Teams can be created, members invited, and all data stays scoped to the team.

## Features

- Billable / non-billable timelog entries
- Client and project management
- Invoice generation with payment tracking
- Monthly performance ratings per team member
- Leave management`,
      techStack: ["Laravel", "Vue.js", "PostgreSQL", "Tailwind CSS"],
      githubUrl: null,
      liveUrl: null,
      featured: true,
      order: 2,
      published: true,
    },
  ];

  for (const project of projects) {
    const exists = await prisma.project.findUnique({ where: { slug: project.slug } });
    if (!exists) {
      await prisma.project.create({ data: project });
      console.log(`✓ Project: ${project.title}`);
    }
  }

  // ── Blog posts ─────────────────────────────────────────────────────────────
  const posts = [
    {
      title: "Why I built my own portfolio CMS instead of using a hosted solution",
      slug: "why-i-built-my-own-portfolio-cms",
      excerpt:
        "Hosted CMS options are great — until they're not. Here's why building your own gives you full control and makes for a better learning exercise.",
      content: `When I decided to rebuild my portfolio, I had three options: use a static site generator with a hosted CMS, pick a managed platform like Webflow, or build the whole thing myself.

I chose the third option — not because the others are bad, but because *building it yourself forces you to make real decisions*.

## The problem with hosted solutions

Every hosted CMS involves tradeoffs you can't fully control. Schema changes need to go through their UI, queries are constrained by their API, and you're one pricing-tier change away from scrambling.

## What I built instead

A Next.js App Router app with:

- **Prisma + Supabase** for the database layer
- **NextAuth** for admin authentication
- **A custom admin dashboard** for CRUD on every content type
- **Supabase Storage** for image uploads

The public side is pure Server Components — zero client-side data fetching, no loading spinners, just HTML delivered fast.

## What I learned

The most valuable part wasn't the code — it was the *decisions*. Connection pooling strategy (PgBouncer for runtime, direct URL for migrations). JWT vs database sessions. How to keep admin auth edge-compatible.

These are the kinds of things you only understand by doing them.

## Is it worth it?

If you're a developer building a portfolio, yes — once. You learn more from one self-hosted CMS than you do from six tutorials about the same topic.`,
      tags: ["Next.js", "CMS", "Architecture"],
      published: true,
      publishedAt: new Date("2026-03-17"),
    },
  ];

  for (const post of posts) {
    const exists = await prisma.blogPost.findUnique({ where: { slug: post.slug } });
    if (!exists) {
      await prisma.blogPost.create({ data: post });
      console.log(`✓ Blog post: ${post.title}`);
    }
  }

  console.log("\n✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
