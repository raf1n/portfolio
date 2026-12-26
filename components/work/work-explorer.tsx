"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ProjectCard } from "@/components/work/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { filterProjects, type ProjectCardData } from "@/lib/filter-projects";
import { projectTypeLabels } from "@/lib/project-format";

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function WorkExplorer({ projects }: { projects: ProjectCardData[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [stack, setStack] = useState("");

  const types = (Object.keys(projectTypeLabels) as ProjectCardData["type"][]).filter(
    (value) => projects.some((project) => project.type === value),
  );
  const stacks = [...new Set(projects.flatMap((project) => project.stack))].sort((a, b) =>
    a.localeCompare(b),
  );

  const matches = filterProjects(projects, {
    query,
    type: types.find((value) => value === type),
    stack: stack || undefined,
  });
  const featured = matches.filter((project) => project.featured);
  const others = matches.filter((project) => !project.featured);

  const clear = () => {
    setQuery("");
    setType("");
    setStack("");
  };

  return (
    <>
      <div role="search" className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr] mb-4">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-subtle pointer-events-none"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search projects"
            placeholder="Search by name or technology"
            className="pl-9"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <select
          aria-label="Type of project"
          className={selectClass}
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="">All types</option>
          {types.map((value) => (
            <option key={value} value={value}>
              {projectTypeLabels[value]}
            </option>
          ))}
        </select>
        <select
          aria-label="Technology"
          className={selectClass}
          value={stack}
          onChange={(event) => setStack(event.target.value)}
        >
          <option value="">All technologies</option>
          {stacks.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <p aria-live="polite" className="text-sm text-subtle">
        {matches.length === 0
          ? "No projects match"
          : `${matches.length} ${matches.length === 1 ? "project" : "projects"}`}
      </p>

      {matches.length === 0 && (
        <div className="border-t py-12">
          <p className="mb-6 text-muted-foreground">
            Try another word, or go back to the full list.
          </p>
          <Button variant="outline" onClick={clear}>
            Clear filters
          </Button>
        </div>
      )}

      <ProjectList title="Case studies" projects={featured} />
      <ProjectList title="More projects" projects={others} />
    </>
  );
}

function ProjectList({ title, projects }: { title: string; projects: ProjectCardData[] }) {
  if (projects.length === 0) return null;
  return (
    <section aria-label={title} className="mt-8">
      <h2 className="text-sm font-medium text-subtle">{title}</h2>
      <ul className="mt-4 divide-y border-t">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
