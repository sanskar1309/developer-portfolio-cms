# Developer Portfolio CMS

A self-hosted portfolio CMS built with Next.js 16, featuring a public-facing site and a password-protected admin dashboard to manage all content.

## Features

- **Public site** — Home, About, Projects, Blog, and Contact pages with dark/light theme toggle
- **Admin dashboard** — CRUD for Projects, Blog Posts, Skills, Experience, and Profile
- **Rich text editor** — Tiptap-powered editor for blog content
- **File uploads** — Image uploads stored in Supabase Storage
- **Authentication** — Email/password login via NextAuth 5 (JWT sessions, no DB)
- **Animations** — Framer Motion page transitions and micro-interactions

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL (Supabase) via Prisma |
| Auth | NextAuth 5 beta |
| Storage | Supabase Storage |
| Animations | Framer Motion |

## Project Structure

```
app/
├── (public)/          # Public-facing site (Home, About, Projects, Blog, Contact)
├── (admin)/admin/     # Protected admin dashboard
└── api/               # Upload and auth API routes
components/
├── public/            # Public site components
└── admin/             # Admin UI components
lib/                   # Prisma client, auth config, Supabase client
prisma/
└── schema.prisma      # Five models: Admin, Project, BlogPost, Skill, Experience
```

## Getting Started

### Prerequisites

- Node.js 22
- A [Supabase](https://supabase.com) project with a `portfolio-images` storage bucket

### Environment Variables

Create a `.env.local` file:

```env
DATABASE_URL=          # Pooled Supabase Postgres (PgBouncer)
DIRECT_URL=            # Direct Supabase Postgres (for migrations)
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
AUTH_SECRET=           # Random secret for NextAuth (run: openssl rand -base64 32)
NEXTAUTH_URL=          # e.g. http://localhost:3000
```

### Installation

```bash
nvm use 22
npm install

# Run database migrations
npm run db:migrate

# Seed initial admin account
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the public site.
Admin dashboard is at [http://localhost:3000/admin](http://localhost:3000/admin).

### Database Commands

```bash
npm run db:migrate      # Run migrations (uses DIRECT_URL)
npm run db:push         # Push schema changes without a migration file
npm run db:studio       # Open Prisma Studio GUI
npx prisma generate     # Regenerate Prisma client after schema changes
```

## Deployment

The app is designed to deploy on [Vercel](https://vercel.com). Set all environment variables in your Vercel project settings, then push to your main branch.

> **Note:** Use `DIRECT_URL` (non-pooled connection) for running migrations in CI/CD. `DATABASE_URL` should point to the PgBouncer pooled endpoint for runtime queries.
