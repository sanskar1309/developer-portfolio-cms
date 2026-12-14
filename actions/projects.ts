"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import slugify from "slugify";
import { z } from "zod";

const ProjectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  content: z.string().optional(),
  techStack: z.string().min(1, "At least one technology is required"),
  githubUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  liveUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  imageUrl: z.string().optional(),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  order: z.number().default(0),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parseTechStack(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function createProject(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const raw = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    content: (formData.get("content") as string) || undefined,
    techStack: formData.get("techStack") as string,
    githubUrl: (formData.get("githubUrl") as string) || undefined,
    liveUrl: (formData.get("liveUrl") as string) || undefined,
    imageUrl: (formData.get("imageUrl") as string) || undefined,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    order: 0,
  };

  const parsed = ProjectSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues[0].message;
  }

  const { techStack, ...rest } = parsed.data;
  const slug = slugify(rest.title, { lower: true, strict: true });

  await prisma.project.create({
    data: { ...rest, slug, techStack: parseTechStack(techStack) },
  });

  revalidatePath("/admin/projects");
  revalidatePath("/work");
  revalidatePath("/");
  redirect("/admin/projects");
}

export async function updateProject(
  id: string,
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const raw = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    content: (formData.get("content") as string) || undefined,
    techStack: formData.get("techStack") as string,
    githubUrl: (formData.get("githubUrl") as string) || undefined,
    liveUrl: (formData.get("liveUrl") as string) || undefined,
    imageUrl: (formData.get("imageUrl") as string) || undefined,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
    order: Number(formData.get("order") ?? 0),
  };

  const parsed = ProjectSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues[0].message;
  }

  const { techStack, ...rest } = parsed.data;
  const slug = slugify(rest.title, { lower: true, strict: true });

  const previous = await prisma.project.findUnique({ where: { id }, select: { slug: true } });

  await prisma.project.update({
    where: { id },
    data: { ...rest, slug, techStack: parseTechStack(techStack) },
  });

  revalidatePath("/admin/projects");
  revalidatePath("/work");
  revalidatePath(`/work/${slug}`);
  // A title change renames the slug — drop the cached page at the old URL too.
  if (previous && previous.slug !== slug) revalidatePath(`/work/${previous.slug}`);
  revalidatePath("/");
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  await requireAuth();
  const { slug } = await prisma.project.delete({ where: { id }, select: { slug: true } });
  revalidatePath("/admin/projects");
  revalidatePath("/work");
  revalidatePath(`/work/${slug}`);
  revalidatePath("/");
}
