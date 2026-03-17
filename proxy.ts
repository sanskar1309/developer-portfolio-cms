import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

// Uses the edge-compatible config so Prisma never loads in the Edge Runtime.
// The `authorized` callback in authConfig handles the /admin/* protection.
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/admin/:path*"],
};
