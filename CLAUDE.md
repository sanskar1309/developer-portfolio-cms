# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
nvm use 22             # Always run this before any npm/node commands
npm run dev            # Start dev server (Next.js with Turbopack)
npm run build          # Production build
npm run lint           # ESLint

# Database
npm run db:migrate     # Run migrations (uses DIRECT_URL)
npm run db:push        # Push schema changes without migration
npm run db:studio      # Open Prisma Studio

# After schema changes, regenerate the Prisma client:
npx prisma generate
```

No tests are configured in this project.

## Architecture

This is a **Next.js App Router** developer portfolio CMS with two distinct surfaces:

- **Public site** (`app/(public)/`) — Home, About, Projects, Blog, Contact. Has its own `layout.tsx` with nav and footer.
- **Admin dashboard** (`app/(admin)/admin/`) — CRUD for all content types. Protected by NextAuth middleware.

### Auth

NextAuth 5 beta with Credentials provider (email/password via bcryptjs). JWT sessions (not DB-backed). Edge-compatible config lives in [lib/auth.config.ts](lib/auth.config.ts); the full config (including Prisma DB lookup) is in [lib/auth.ts](lib/auth.ts). The middleware in [proxy.ts](proxy.ts) protects all `/admin/*` routes.

### Database

PostgreSQL on Supabase via Prisma with `@prisma/adapter-pg`. Two connection URLs:
- `DATABASE_URL` — PgBouncer pooled (runtime)
- `DIRECT_URL` — Direct connection (migrations only, configured in [prisma.config.ts](prisma.config.ts))

Prisma client is generated to `app/generated/prisma/` (not the default location). The singleton is in [lib/prisma.ts](lib/prisma.ts). Five models: `Admin`, `Project`, `BlogPost`, `Skill`, `Experience`.

### File Uploads

POST `/api/upload` — authenticated, validates MIME type (JPEG/PNG/WebP/GIF) and size (5 MB max), stores in Supabase Storage bucket `portfolio-images` with UUID filenames. Supabase client (service role) is created server-side in [lib/supabase.ts](lib/supabase.ts).

### Import Alias

`@/*` maps to the project root (e.g., `@/lib/prisma`, `@/components/ui/Button`).

## Environment Variables

```
DATABASE_URL          # Pooled Supabase Postgres (PgBouncer)
DIRECT_URL            # Direct Supabase Postgres (migrations)
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
AUTH_SECRET
NEXTAUTH_URL
```
