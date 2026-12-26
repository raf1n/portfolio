import type { Project } from "./project-schema";

export type ProjectCardData = Pick<
  Project,
  "slug" | "name" | "tagline" | "type" | "organisation" | "period" | "stack" | "featured"
> & { cost?: string };

export function toCardData(project: Project): ProjectCardData {
  const { slug, name, tagline, type, organisation, period, stack, featured } = project;
  return {
    slug,
    name,
    tagline,
    type,
    organisation,
    period,
    stack,
    featured,
    cost: project.stories[0]?.tradeOff,
  };
}

export function filterProjects(
  projects: ProjectCardData[],
  filter: { query: string; type?: Project["type"]; stack?: string },
): ProjectCardData[] {
  const query = filter.query.trim().toLowerCase();
  return projects.filter(
    (project) =>
      (!filter.type || project.type === filter.type) &&
      (!filter.stack || project.stack.includes(filter.stack)) &&
      [project.name, project.tagline, ...project.stack].some((value) =>
        value.toLowerCase().includes(query),
      ),
  );
}
