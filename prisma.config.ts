import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Transaction-mode pooler URL — used by the app at runtime (via PgBouncer)
    url: process.env["DATABASE_URL"],
  },
});
