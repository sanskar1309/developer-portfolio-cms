import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles and learning notes by Sanskar Maharwade.",
};

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold">Blog</h1>
      <p className="mt-4 text-muted-foreground">Coming soon.</p>
    </main>
  );
}
