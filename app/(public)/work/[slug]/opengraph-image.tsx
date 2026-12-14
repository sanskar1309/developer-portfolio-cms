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
  const project = await prisma.project.findUnique({
    where: { slug, published: true },
    select: { title: true, description: true, techStack: true },
  });

  const title = project?.title ?? "Project";
  const description = project?.description ?? "";
  const techStack = project?.techStack.slice(0, 5) ?? [];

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
        <p
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: 20,
          }}
        >
          Project
        </p>

        <h1
          style={{
            fontSize: title.length > 50 ? 48 : 64,
            fontWeight: 700,
            color: "#f9fafb",
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {title}
        </h1>

        {description && (
          <p
            style={{
              marginTop: 24,
              fontSize: 20,
              color: "#9ca3af",
              maxWidth: 800,
              lineHeight: 1.5,
            }}
          >
            {description.length > 150 ? description.slice(0, 150) + "…" : description}
          </p>
        )}

        {techStack.length > 0 && (
          <div style={{ display: "flex", gap: 10, marginTop: 32 }}>
            {techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  background: "#1f2937",
                  color: "#9ca3af",
                  fontSize: 13,
                  padding: "4px 12px",
                  borderRadius: 6,
                }}
              >
                {tech}
              </span>
            ))}
          </div>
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
          <p style={{ fontSize: 16, color: "#4b5563" }}>{siteHost}</p>
        </div>
      </div>
    ),
    { ...size },
  );
}
