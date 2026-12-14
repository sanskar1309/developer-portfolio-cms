import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const siteHost = new URL(siteConfig.url).host;

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function OgImage({ params }: Props) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug, published: true },
    select: { title: true, excerpt: true, tags: true },
  });

  const title = post?.title ?? "Blog Post";
  const excerpt = post?.excerpt ?? "";
  const tags = post?.tags.slice(0, 3) ?? [];

  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                background: "#1f2937",
                color: "#9ca3af",
                fontSize: 13,
                padding: "4px 12px",
                borderRadius: 6,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h1
          style={{
            fontSize: title.length > 60 ? 44 : 56,
            fontWeight: 700,
            color: "#f9fafb",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {title}
        </h1>

        {excerpt && (
          <p
            style={{
              marginTop: 24,
              fontSize: 20,
              color: "#9ca3af",
              maxWidth: 800,
              lineHeight: 1.5,
            }}
          >
            {excerpt.length > 150 ? excerpt.slice(0, 150) + "…" : excerpt}
          </p>
        )}

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <p style={{ fontSize: 16, color: "#6b7280" }}>Sanskar Maharwade</p>
          <p style={{ fontSize: 16, color: "#4b5563" }}>{siteHost}/blog</p>
        </div>
      </div>
    ),
    { ...size },
  );
}
