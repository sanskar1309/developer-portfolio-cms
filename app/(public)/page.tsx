import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sanskar Maharwade | Full Stack Developer",
  description:
    "Full Stack Developer specialising in Next.js, TypeScript, and scalable system design. Welcome to my portfolio.",
};

export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] px-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        Sanskar Maharwade
      </h1>
      <p className="mt-4 text-xl text-muted-foreground">
        Full Stack Developer
      </p>
      <p className="mt-6 max-w-xl text-base text-muted-foreground">
        I build scalable web products with Next.js, TypeScript, and modern
        engineering practices. This site is managed through a custom CMS I built
        myself.
      </p>
    </section>
  );
}
