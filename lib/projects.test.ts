import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  getFeaturedProjects,
  getNextProject,
  getProject,
  getProjects,
  loadProjects,
  parseProject,
} from "@/lib/projects";

const story = {
  title: "A story",
  problem: "A problem.",
  decision: "A decision.",
  tradeOff: "A trade-off.",
  result: "A result.",
};

function validProject(overrides: Record<string, unknown> = {}) {
  return {
    slug: "sample-app",
    name: "Sample App",
    tagline: "A sample project.",
    type: "personal",
    period: { start: "2026-01" },
    featured: true,
    order: 1,
    role: "Developer",
    overview: ["One paragraph."],
    stack: ["TypeScript"],
    workedOn: [{ area: "API", detail: "Everything." }],
    stories: [story, story],
    images: [],
    links: {},
    ...overrides,
  };
}

const image = { src: "/projects/sample-app/home.png", alt: "Home page" };

describe("parseProject", () => {
  it("returns a valid project", () => {
    const project = parseProject("sample-app.json", validProject({ images: [image] }));
    expect(project.name).toBe("Sample App");
    expect(project.images).toEqual([image]);
  });

  it("rejects a Systech project with an image, naming the file", () => {
    const raw = validProject({
      type: "employer",
      organisation: "Systech Digital",
      images: [image],
    });
    expect(() => parseProject("sample-app.json", raw)).toThrow(
      /sample-app\.json[\s\S]*Systech/,
    );
  });

  it("rejects a slug that differs from the filename", () => {
    expect(() => parseProject("other.json", validProject())).toThrow(/other\.json[\s\S]*slug/);
  });

  it("rejects more own commits than total commits", () => {
    const raw = validProject({ commits: { own: 5, total: 4 }, countedOn: "2026-12-26" });
    expect(() => parseProject("sample-app.json", raw)).toThrow(/commits\.own/);
  });

  it("rejects commits without a count date", () => {
    const raw = validProject({ commits: { own: 4, total: 5 } });
    expect(() => parseProject("sample-app.json", raw)).toThrow(/countedOn/);
  });

  it("rejects scale without a count date", () => {
    const raw = validProject({ scale: [{ label: "Endpoints", value: "about 40" }] });
    expect(() => parseProject("sample-app.json", raw)).toThrow(/countedOn/);
  });

  it("rejects a featured project with fewer than two stories", () => {
    expect(() =>
      parseProject("sample-app.json", validProject({ stories: [story] })),
    ).toThrow(/stories/);
  });

  it("accepts a site, an admin panel and a repository as links", () => {
    const links = {
      live: "https://example.com",
      admin: "https://admin.example.com",
      repo: "https://github.com/example/app",
    };
    expect(parseProject("sample-app.json", validProject({ links })).links).toEqual(links);
  });

  it("keeps the list of work", () => {
    const project = parseProject("sample-app.json", validProject());
    expect(project.workedOn).toEqual([{ area: "API", detail: "Everything." }]);
  });

  it("rejects a featured project with no list of work", () => {
    expect(() =>
      parseProject("sample-app.json", validProject({ workedOn: [] })),
    ).toThrow(/needs a list of work/);
  });

  it("rejects an image outside the project's own folder", () => {
    const raw = validProject({ images: [{ ...image, src: "/projects/other/home.png" }] });
    expect(() => parseProject("sample-app.json", raw)).toThrow(/\/projects\/sample-app\//);
  });

  it("rejects unknown keys", () => {
    expect(() =>
      parseProject("sample-app.json", validProject({ internalNotes: "x" })),
    ).toThrow(/internalNotes/);
  });
});

describe("loadProjects", () => {
  let dir: string;
  beforeEach(() => {
    dir = mkdtempSync(path.join(os.tmpdir(), "projects-"));
  });
  afterEach(() => rmSync(dir, { recursive: true, force: true }));

  const write = (slug: string, overrides: Record<string, unknown>) =>
    writeFileSync(
      path.join(dir, `${slug}.json`),
      JSON.stringify(validProject({ slug, ...overrides })),
    );

  it("sorts by order, then name", () => {
    write("a", { name: "Zeta", order: 2 });
    write("b", { name: "Alpha", order: 2 });
    write("c", { name: "Omega", order: 1 });
    expect(loadProjects(dir).map((p) => p.name)).toEqual(["Omega", "Alpha", "Zeta"]);
  });

  it("names the file when the JSON is broken", () => {
    writeFileSync(path.join(dir, "broken.json"), "{");
    expect(() => loadProjects(dir)).toThrow(/broken\.json/);
  });
});

describe("project content", () => {
  it("has exactly eight featured projects, and every file parses", () => {
    expect(getFeaturedProjects().map((p) => p.slug)).toEqual([
      "bdrcs-mis",
      "server-monitor",
      "easeshopping",
      "celestial-weather",
      "done-well",
      "restro-fx",
      "advisory-mesh",
      "time-tracker",
    ]);
  });

  it("has no images on Systech projects", () => {
    const systech = getProjects().filter((p) => /systech/i.test(p.organisation ?? ""));
    expect(systech.length).toBeGreaterThan(0);
    expect(systech.flatMap((p) => p.images)).toEqual([]);
  });

  it("hides a draft from the list, its own page and the next link", () => {
    const drafts = loadProjects("content/projects").filter((p) => p.draft);
    expect(drafts.map((p) => p.slug)).toEqual(["bd-nid"]);
    expect(getProjects().some((p) => p.draft)).toBe(false);
    expect(getProject("bd-nid")).toBeUndefined();
    expect(getNextProject("celestial-weather")?.slug).toBe("done-well");
  });

  it("gives the next project, and returns to the first after the last", () => {
    expect(getNextProject("bdrcs-mis")?.slug).toBe("server-monitor");
    expect(getNextProject(getProjects().at(-1)!.slug)?.slug).toBe("bdrcs-mis");
    expect(getNextProject("does-not-exist")).toBeUndefined();
  });

  it("finds a project by slug and returns undefined for an unknown one", () => {
    expect(getProject("done-well")?.name).toBe("Done Well");
    expect(getProject("does-not-exist")).toBeUndefined();
  });
});
