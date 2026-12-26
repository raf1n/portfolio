// Server only: reads project files from disk. Never import from a client component.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { projectSchema, type Project } from "./project-schema";

const projectsDir = path.join(process.cwd(), "content", "projects");

export function parseProject(filename: string, raw: unknown): Project {
  const parsed = projectSchema.safeParse(raw);
  if (!parsed.success) {
    const problems = parsed.error.issues
      .map((issue) => `  ${issue.path.join(".") || "(root)"}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid project file ${filename}:\n${problems}`);
  }
  if (`${parsed.data.slug}.json` !== filename) {
    throw new Error(
      `Invalid project file ${filename}: slug "${parsed.data.slug}" must match the filename`,
    );
  }
  return parsed.data;
}

export function loadProjects(dir: string): Project[] {
  return readdirSync(dir)
    .filter((filename) => filename.endsWith(".json"))
    .map((filename) => {
      let raw: unknown;
      try {
        raw = JSON.parse(readFileSync(path.join(dir, filename), "utf8"));
      } catch (error) {
        throw new Error(`Invalid project file ${filename}: ${(error as Error).message}`);
      }
      return parseProject(filename, raw);
    })
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export function getProjects(): Project[] {
  return loadProjects(projectsDir).filter((project) => !project.draft);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getNextProject(slug: string): Project | undefined {
  const projects = getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return undefined;
  return projects[(index + 1) % projects.length];
}
