import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, posts] = await Promise.all([
    prisma.project.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }).catch(() => []),
    prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }).catch(() => []),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    // The homepage contains hero, projects, about, and contact as scroll sections —
    // only the root URL needs to appear in the sitemap.
    { url: siteConfig.url, lastModified: new Date(), priority: 1 },
    { url: `${siteConfig.url}/work`, lastModified: new Date(), priority: 0.9 },
    { url: `${siteConfig.url}/blog`, lastModified: new Date(), priority: 0.9 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map(({ slug, updatedAt }) => ({
    url: `${siteConfig.url}/work/${slug}`,
    lastModified: updatedAt,
    priority: 0.8,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map(({ slug, updatedAt }) => ({
    url: `${siteConfig.url}/blog/${slug}`,
    lastModified: updatedAt,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
