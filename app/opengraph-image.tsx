import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Sanskar Maharwade | Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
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
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: 24,
          }}
        >
          Full Stack Developer
        </p>
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#f9fafb",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Sanskar
          <br />
          Maharwade
        </h1>
        <p
          style={{
            marginTop: 32,
            fontSize: 22,
            color: "#9ca3af",
            maxWidth: 700,
            lineHeight: 1.5,
          }}
        >
          Building scalable web products with Next.js, TypeScript, and modern
          engineering practices.
        </p>
        <p
          style={{
            marginTop: "auto",
            fontSize: 16,
            color: "#4b5563",
          }}
        >
          sanskarmaharwade.dev
        </p>
      </div>
    ),
    { ...size },
  );
}
