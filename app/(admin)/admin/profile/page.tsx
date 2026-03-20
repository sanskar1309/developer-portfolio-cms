import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "@/components/admin/ProfileForm";
import { updateProfile } from "@/actions/profile";

export const metadata: Metadata = {
  title: "Profile",
  robots: { index: false, follow: false },
};

const PROFILE_SELECT = {
  profileImageUrl: true,
  name:            true,
  headline:        true,
  bio:             true,
  contactEmail:    true,
  github:          true,
  linkedin:        true,
  twitter:         true,
  website:         true,
  youtube:         true,
  devto:           true,
  bluesky:         true,
  resumeUrl:       true,
  aboutBio:        true,
} as const;

export default async function ProfilePage() {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) redirect("/login");

  const admin = await prisma.admin.findUnique({
    where: { email },
    select: PROFILE_SELECT,
  });

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Profile</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Everything here is shown on the public portfolio.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
        <ProfileForm action={updateProfile} defaults={admin ?? {}} />
      </div>
    </div>
  );
}
