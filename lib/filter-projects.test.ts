import { describe, expect, it } from "vitest";
import { filterProjects, toCardData, type ProjectCardData } from "@/lib/filter-projects";
import type { Project } from "@/lib/project-schema";

const project = (overrides: Partial<ProjectCardData>): ProjectCardData => ({
  slug: "sample",
  name: "Sample",
  tagline: "A sample.",
  type: "personal",
  period: { start: "2026-01" },
  stack: ["TypeScript"],
  featured: true,
  ...overrides,
});

const shop = project({ slug: "shop", name: "Corner Shop", type: "team", stack: ["Next.js", "PostgreSQL"] });
const weather = project({ slug: "weather", name: "Sky", tagline: "Forecasts for Bangladesh.", type: "employer", stack: ["NestJS", "PostgreSQL"] });
const timer = project({ slug: "timer", name: "Timer", stack: ["Electron"] });
const all = [shop, weather, timer];

describe("filterProjects", () => {
  it("returns everything for an empty filter", () => {
    expect(filterProjects(all, { query: "" })).toEqual(all);
  });

  it("matches the name, ignoring case and outer spaces", () => {
    expect(filterProjects(all, { query: "  cORNER " })).toEqual([shop]);
  });

  it("matches the tagline", () => {
    expect(filterProjects(all, { query: "bangladesh" })).toEqual([weather]);
  });

  it("matches the stack", () => {
    expect(filterProjects(all, { query: "electron" })).toEqual([timer]);
  });

  it("combines type and stack with the query", () => {
    expect(filterProjects(all, { query: "", stack: "PostgreSQL" })).toEqual([shop, weather]);
    expect(filterProjects(all, { query: "", stack: "PostgreSQL", type: "team" })).toEqual([shop]);
    expect(filterProjects(all, { query: "sky", stack: "PostgreSQL", type: "team" })).toEqual([]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterProjects(all, { query: "zzz" })).toEqual([]);
  });
});

describe("toCardData", () => {
  const full: Project = {
    ...shop,
    order: 1,
    role: "Developer",
    overview: ["Text."],
    workedOn: [],
    stories: [
      { title: "T", problem: "P", decision: "D", tradeOff: "It is slower.", result: "R" },
    ],
    images: [],
    links: {},
  };

  it("takes the cost from the first story and leaves the rest out", () => {
    const card = toCardData(full);
    expect(card.cost).toBe("It is slower.");
    expect(card).not.toHaveProperty("stories");
    expect(card).not.toHaveProperty("role");
  });

  it("has no cost for a project without stories", () => {
    expect(toCardData({ ...full, stories: [] }).cost).toBeUndefined();
  });
});
