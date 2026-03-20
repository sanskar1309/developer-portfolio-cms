/**
 * One-time script to populate profile, skills, and experience from resume.
 * Run: dotenv -e .env.local -- tsx prisma/seed-resume.ts
 */
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL ?? process.env.DIRECT_URL ?? "",
});
const prisma = new PrismaClient({ adapter });

async function main() {
  // ── Admin Profile ─────────────────────────────────────────────────────────
  await prisma.admin.updateMany({
    data: {
      name: "Sanskar Maharwade",
      headline: "Full-Stack Frontend Engineer",
      bio: "Full-Stack Frontend Engineer with 2+ years of experience building production-grade SaaS and ERP-style web applications using React, Next.js, Vue, and Node.js. Experienced in architecting scalable UI systems, SSR applications, multilingual platforms, and data-heavy dashboards. Strong in API integrations, performance optimization, and AI-assisted development workflows. Comfortable owning features end-to-end from database to deployment.",
      contactEmail: "rmaharwade@gmail.com",
      github: "https://github.com/sanskarmaharwade",
      linkedin: "https://linkedin.com/in/sanskarmaharwade",
    },
  });
  console.log("✓ Admin profile updated");

  // ── Skills — wipe and replace ─────────────────────────────────────────────
  await prisma.skill.deleteMany({});

  await prisma.skill.createMany({
    data: [
      // Frontend
      { name: "React.js",          category: "Frontend",           level: 5, order: 1 },
      { name: "Next.js",           category: "Frontend",           level: 5, order: 2 },
      { name: "Vue 2/3",           category: "Frontend",           level: 5, order: 3 },
      { name: "Nuxt 2/3",          category: "Frontend",           level: 4, order: 4 },
      { name: "TypeScript",        category: "Frontend",           level: 5, order: 5 },
      { name: "JavaScript (ES6+)", category: "Frontend",           level: 5, order: 6 },
      // Backend
      { name: "Node.js",           category: "Backend",            level: 4, order: 1 },
      { name: "Express.js",        category: "Backend",            level: 4, order: 2 },
      { name: "PostgreSQL",        category: "Backend",            level: 4, order: 3 },
      { name: "MongoDB",           category: "Backend",            level: 3, order: 4 },
      { name: "Supabase",          category: "Backend",            level: 4, order: 5 },
      { name: "REST APIs",         category: "Backend",            level: 5, order: 6 },
      // UI & Styling
      { name: "Tailwind CSS",      category: "UI & Styling",       level: 5, order: 1 },
      { name: "shadcn/ui",         category: "UI & Styling",       level: 4, order: 2 },
      { name: "Material UI",       category: "UI & Styling",       level: 4, order: 3 },
      { name: "Vuetify",           category: "UI & Styling",       level: 4, order: 4 },
      { name: "PrimeVue",          category: "UI & Styling",       level: 3, order: 5 },
      { name: "Bootstrap",         category: "UI & Styling",       level: 4, order: 6 },
      { name: "Storybook",         category: "UI & Styling",       level: 4, order: 7 },
      // State Management
      { name: "Redux",             category: "State Management",   level: 4, order: 1 },
      { name: "Zustand",           category: "State Management",   level: 4, order: 2 },
      { name: "Vuex",              category: "State Management",   level: 4, order: 3 },
      { name: "Pinia",             category: "State Management",   level: 4, order: 4 },
      // Tools & Architecture
      { name: "SSR",               category: "Tools & Architecture", level: 5, order: 1 },
      { name: "Monorepos",         category: "Tools & Architecture", level: 4, order: 2 },
      { name: "Vite",              category: "Tools & Architecture", level: 4, order: 3 },
      { name: "Webpack",           category: "Tools & Architecture", level: 3, order: 4 },
      { name: "Git",               category: "Tools & Architecture", level: 5, order: 5 },
      { name: "CI/CD",             category: "Tools & Architecture", level: 3, order: 6 },
      // AI Tools
      { name: "Claude",            category: "AI Tools",           level: 5, order: 1 },
      { name: "Cursor",            category: "AI Tools",           level: 4, order: 2 },
      { name: "GitHub Copilot",    category: "AI Tools",           level: 4, order: 3 },
      { name: "Blackbox AI",       category: "AI Tools",           level: 3, order: 4 },
    ],
  });
  console.log("✓ 32 skills inserted");

  // ── Experience — wipe and replace ────────────────────────────────────────
  await prisma.experience.deleteMany({});

  await prisma.experience.createMany({
    data: [
      {
        role: "Software Engineer (Frontend)",
        company: "Ranium Systems Pvt. Ltd.",
        startDate: new Date("2024-10-01"),
        endDate: null,
        location: "Nagpur, India",
        description:
          "Building scalable ERP-style SaaS applications across React, Vue 2, and Vue 3 (Nuxt). Developed a Storybook-driven design system within a monorepo used across multiple ERP modules. Delivered a 7-language multilingual platform with locale-aware routing. Implemented Tailwind v3 → v4 migration with zero UI regression. Built a secure identity verification module integrated with GBG APIs. Architected reusable cross-framework UI components shared between React and Vue. Contributed to LaraCon — a real-time gamification platform with live scoring and interaction flows. Collaborating with UK stakeholders in Agile sprint cycles.",
        order: 1,
      },
      {
        role: "Associate Software Developer",
        company: "CodeNicely",
        startDate: new Date("2024-02-01"),
        endDate: new Date("2024-09-30"),
        location: "Raipur, India",
        description:
          "Built and maintained a full ERP-style Bar Management System handling inventory, pricing, billing, and admin workflows. Integrated 100+ REST APIs including Google Maps and Razorpay. Improved performance by ~70% via SSR implementation, caching strategies, and optimised data flows. Migrated a legacy Livewire system to React for an Event & Ticketing platform. Built seat selection engine, admin dashboards, and payment workflows. Developed multilingual & RTL-ready auction flows for a Real Estate bidding platform.",
        order: 2,
      },
      {
        role: "Recruitment Specialist → Team Lead",
        company: "SGS Consulting",
        startDate: new Date("2021-08-01"),
        endDate: new Date("2023-09-30"),
        location: "Raipur, India",
        description:
          "Led recruitment teams and analysed performance across IT, Finance, biotech, and Pharma. Prepared Excel-based data dashboards and managed end-to-end hiring. Acted as the main liaison for candidate sourcing and issue resolution across multiple teams.",
        order: 3,
      },
    ],
  });
  console.log("✓ 3 experiences inserted");

  // ── FitNest project ───────────────────────────────────────────────────────
  const fitnest = await prisma.project.findUnique({ where: { slug: "fitnest" } });
  if (!fitnest) {
    await prisma.project.create({
      data: {
        title: "FitNest",
        slug: "fitnest",
        description:
          "A full-stack SaaS fitness tracker with authentication, daily goals, calorie tracking, yoga routines, and meditation modules.",
        content: `## Overview

FitNest is a full-stack wellness platform built with Next.js, PostgreSQL, Supabase, and shadcn/ui. It covers the full fitness loop — goal setting, calorie tracking, yoga routines, and guided meditation — all under one login.

## Features

- Authentication and user accounts
- Daily goals and progress tracking
- Calorie tracking module
- Yoga routine library
- Meditation module
- Responsive dashboard with optimised rendering and efficient state management

## Technical notes

Designed the database schema and backend APIs for scalable user progress tracking. Focused on clean UI architecture and production-grade performance.`,
        techStack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "shadcn/ui"],
        githubUrl: null,
        liveUrl: null,
        featured: true,
        order: 3,
        published: true,
      },
    });
    console.log("✓ Project: FitNest");
  } else {
    console.log("  FitNest already exists — skipping.");
  }

  console.log("\n✅ Resume import complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
