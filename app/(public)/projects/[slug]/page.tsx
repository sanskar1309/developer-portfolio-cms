import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // TODO: fetch project from DB and return real metadata
  return { title: slug };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  // TODO: fetch project by slug from DB
  void slug;
  notFound();
}
