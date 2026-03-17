import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Direct connection required for migrations (not via PgBouncer)
    url: process.env["DIRECT_URL"],
  },
});
