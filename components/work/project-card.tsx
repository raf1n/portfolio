import Link from "next/link";
import type { ProjectCardData } from "@/lib/filter-projects";
import { formatPeriod, projectTypeLabels } from "@/lib/project-format";

export function ProjectCard({ project }: { project: ProjectCardData }) {
  const origin = project.organisation ?? `${projectTypeLabels[project.type]} project`;

  return (
    <article className="group relative grid gap-x-12 gap-y-4 py-8 md:grid-cols-[1fr_16rem]">
      <div>
        <h3 className="text-xl font-medium">
          <Link
            href={`/work/${project.slug}`}
            className="focus-ring underline decoration-transparent decoration-1 underline-offset-4 transition-colors after:absolute after:inset-0 group-hover:decoration-signal"
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-xl leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>
        <p className="mt-4 text-sm text-subtle">
          {origin}, {formatPeriod(project.period)}
        </p>
        <p className="mt-1 text-sm text-subtle">{project.stack.join(", ")}</p>
      </div>
      {project.cost && (
        <div className="border-l-2 border-signal pl-4 text-sm leading-relaxed md:self-start">
          <p className="font-medium text-signal">What it cost</p>
          <p className="mt-1 text-muted-foreground">{project.cost}</p>
        </div>
      )}
    </article>
  );
}
