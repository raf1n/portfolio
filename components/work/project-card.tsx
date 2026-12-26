import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ProjectCardData } from "@/lib/filter-projects";
import { formatPeriod, projectTypeLabels } from "@/lib/project-format";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function origin(project: ProjectCardData) {
  return project.organisation ?? `${projectTypeLabels[project.type]} project`;
}

export function ProjectCard({ project }: { project: ProjectCardData }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group h-full bg-card/30 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:border-accent/50 transition-colors duration-300 flex flex-col ${focusRing}`}
    >
      <div className="p-6 border-b border-border/50 bg-secondary/20">
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          {origin(project)}, {formatPeriod(project.period)}
        </p>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-muted-foreground text-sm mb-6">{project.tagline}</p>
        <div className="mt-auto flex flex-wrap gap-2 mb-6">
          {project.stack.map((item) => (
            <Badge
              key={item}
              variant="outline"
              className="text-[10px] font-mono border-primary/20 text-foreground/80"
            >
              {item}
            </Badge>
          ))}
        </div>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
          {project.featured ? "Read the case study" : "See the project"}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function ProjectRow({ project }: { project: ProjectCardData }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group block rounded-lg border border-border/50 bg-card/30 p-5 hover:border-accent/50 transition-colors ${focusRing}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
          {project.name}
        </h3>
        <span className="text-xs font-mono text-muted-foreground">
          {origin(project)}, {formatPeriod(project.period)}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mt-2">{project.tagline}</p>
    </Link>
  );
}
