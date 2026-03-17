"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const SkillSchema = z.object({
  name: z.string().min(1, "Name is required"),
  category: z.string().min(1, "Category is required"),
  level: z.number().int().min(1).max(5),
  order: z.number().int().default(0),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

export async function createSkill(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const parsed = SkillSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    level: Number(formData.get("level") ?? 3),
    order: Number(formData.get("order") ?? 0),
  });

  if (!parsed.success) return parsed.error.issues[0].message;

  await prisma.skill.create({ data: parsed.data });
  revalidatePath("/admin/skills");
  revalidatePath("/");
  return null;
}

export async function updateSkill(
  id: string,
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const parsed = SkillSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    level: Number(formData.get("level") ?? 3),
    order: Number(formData.get("order") ?? 0),
  });

  if (!parsed.success) return parsed.error.issues[0].message;

  await prisma.skill.update({ where: { id }, data: parsed.data });
  revalidatePath("/admin/skills");
  revalidatePath("/");
  return null;
}

export async function deleteSkill(id: string) {
  await requireAuth();
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/admin/skills");
  revalidatePath("/");
}
