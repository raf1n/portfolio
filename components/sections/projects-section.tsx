import Link from "next/link";
import { ProjectCard } from "@/components/work/project-card";
import type { ProjectCardData } from "@/lib/filter-projects";
import { Section } from "./section";

export function ProjectsSection({ projects }: { projects: ProjectCardData[] }) {
  return (
    <Section id="projects" title="Projects">
      <ul className="-mt-8 divide-y">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <Link href="/work" className="text-link mt-4 inline-block font-medium">
        See all work
      </Link>
    </Section>
  );
}
