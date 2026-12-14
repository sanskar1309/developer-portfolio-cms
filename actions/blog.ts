"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import slugify from "slugify";
import { z } from "zod";

const BlogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  excerpt: z.string().optional(),
  content: z.string().min(1, "Content is required"),
  coverImageUrl: z.string().optional(),
  tags: z.string().optional(),
  published: z.boolean().default(false),
});

async function requireAuth() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

function parseTags(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function createBlogPost(
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const raw = {
    title: formData.get("title") as string,
    excerpt: (formData.get("excerpt") as string) || undefined,
    content: formData.get("content") as string,
    coverImageUrl: (formData.get("coverImageUrl") as string) || undefined,
    tags: (formData.get("tags") as string) || undefined,
    published: formData.get("published") === "on",
  };

  const parsed = BlogPostSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues[0].message;
  }

  const { tags, ...rest } = parsed.data;
  const slug = slugify(rest.title, { lower: true, strict: true });
  const publishedAt = rest.published ? new Date() : null;

  await prisma.blogPost.create({
    data: {
      ...rest,
      slug,
      tags: parseTags(tags),
      publishedAt,
    },
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath("/");
  redirect("/admin/blog");
}

export async function updateBlogPost(
  id: string,
  _prevState: string | null,
  formData: FormData
): Promise<string | null> {
  await requireAuth();

  const raw = {
    title: formData.get("title") as string,
    excerpt: (formData.get("excerpt") as string) || undefined,
    content: formData.get("content") as string,
    coverImageUrl: (formData.get("coverImageUrl") as string) || undefined,
    tags: (formData.get("tags") as string) || undefined,
    published: formData.get("published") === "on",
  };

  const parsed = BlogPostSchema.safeParse(raw);
  if (!parsed.success) {
    return parsed.error.issues[0].message;
  }

  const { tags, ...rest } = parsed.data;
  const slug = slugify(rest.title, { lower: true, strict: true });

  const existing = await prisma.blogPost.findUnique({ where: { id } });
  const publishedAt =
    rest.published && !existing?.publishedAt ? new Date() : existing?.publishedAt ?? null;

  await prisma.blogPost.update({
    where: { id },
    data: {
      ...rest,
      slug,
      tags: parseTags(tags),
      publishedAt,
    },
  });

  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  // A title change renames the slug — drop the cached page at the old URL too.
  if (existing && existing.slug !== slug) revalidatePath(`/blog/${existing.slug}`);
  revalidatePath("/");
  redirect("/admin/blog");
}

export async function deleteBlogPost(id: string) {
  await requireAuth();
  const { slug } = await prisma.blogPost.delete({ where: { id }, select: { slug: true } });
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/");
}
