import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.fa.projects.items.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = site.fa.projects.items.find((item) => item.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | هادی نعمتی`,
    description: project.blurb,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | هادی نعمتی`,
      description: project.blurb,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [
        {
          url: project.image.src,
          width: project.image.width,
          height: project.image.height,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | هادی نعمتی`,
      description: project.blurb,
      images: [project.image.src],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = site.fa.projects.items.find((item) => item.slug === slug);
  if (!project) notFound();

  return <ProjectCaseStudy slug={project.slug} />;
}
