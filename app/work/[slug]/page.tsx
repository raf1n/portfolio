import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/navigation";
import FooterSection from "@/components/sections/footer-section";
import { CaseStudy } from "@/components/work/case-study";
import { getNextProject, getProject, getProjects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} - Rahim Uddin Rafin`,
    description: project.tagline,
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 pb-20 pt-32">
        <CaseStudy project={project} next={getNextProject(project.slug)} />
      </main>
      <FooterSection />
    </div>
  );
}
