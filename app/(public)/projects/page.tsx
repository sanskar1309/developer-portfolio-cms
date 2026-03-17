import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Engineering projects built by Sanskar Maharwade.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-4 text-muted-foreground">Coming soon.</p>
    </main>
  );
}
