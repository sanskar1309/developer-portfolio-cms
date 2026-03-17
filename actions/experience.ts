"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const ExperienceSchema = z.object({
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
  description: z.string().min(1, "Description is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  location: z.string().optional(),
  order: z.number().int().default(0),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

export async function createExperience(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const raw = {
    company: formData.get("company") as string,
    role: formData.get("role") as string,
    description: formData.get("description") as string,
    startDate: formData.get("startDate") as string,
    endDate: (formData.get("endDate") as string) || undefined,
    location: (formData.get("location") as string) || undefined,
    order: Number(formData.get("order") ?? 0),
  };

  const parsed = ExperienceSchema.safeParse(raw);
  if (!parsed.success) return parsed.error.issues[0].message;

  await prisma.experience.create({
    data: {
      ...parsed.data,
      startDate: new Date(parsed.data.startDate),
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
    },
  });

  revalidatePath("/admin/experience");
  revalidatePath("/about");
  return null;
}

export async function updateExperience(
  id: string,
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const raw = {
    company: formData.get("company") as string,
    role: formData.get("role") as string,
    description: formData.get("description") as string,
    startDate: formData.get("startDate") as string,
    endDate: (formData.get("endDate") as string) || undefined,
    location: (formData.get("location") as string) || undefined,
    order: Number(formData.get("order") ?? 0),
  };

  const parsed = ExperienceSchema.safeParse(raw);
  if (!parsed.success) return parsed.error.issues[0].message;

  await prisma.experience.update({
    where: { id },
    data: {
      ...parsed.data,
      startDate: new Date(parsed.data.startDate),
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
    },
  });

  revalidatePath("/admin/experience");
  revalidatePath("/about");
  return null;
}

export async function deleteExperience(id: string) {
  await requireAuth();
  await prisma.experience.delete({ where: { id } });
  revalidatePath("/admin/experience");
  revalidatePath("/about");
}
