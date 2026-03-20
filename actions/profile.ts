"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function requireAuth() {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Unauthorized");
  return session.user.email;
}

function str(formData: FormData, key: string): string | null {
  const v = (formData.get(key) as string | null)?.trim();
  return v || null;
}

export async function updateProfile(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  const email = await requireAuth();

  await prisma.admin.update({
    where: { email },
    data: {
      profileImageUrl: str(formData, "profileImageUrl"),
      name:            str(formData, "name"),
      headline:        str(formData, "headline"),
      bio:             str(formData, "bio"),
      contactEmail:    str(formData, "contactEmail"),
      github:          str(formData, "github"),
      linkedin:        str(formData, "linkedin"),
      twitter:         str(formData, "twitter"),
      website:         str(formData, "website"),
      youtube:         str(formData, "youtube"),
      devto:           str(formData, "devto"),
      bluesky:         str(formData, "bluesky"),
      resumeUrl:       str(formData, "resumeUrl"),
      aboutBio:        str(formData, "aboutBio"),
    },
  });

  revalidatePath("/admin/profile");
  revalidatePath("/");
  return null;
}
