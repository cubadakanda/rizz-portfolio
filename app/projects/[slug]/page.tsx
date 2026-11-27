import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import { ProjectDetailView } from "@/components/project-detail-view";

export function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = projects.some((p) => p.slug === slug);

  if (!exists) {
    notFound();
  }

  return <ProjectDetailView slug={slug} />;
}
