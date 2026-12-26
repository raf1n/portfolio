import { z } from "zod";

const text = z.string().trim().min(1);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use YYYY-MM");
const count = z.number().int().nonnegative();

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  type: "personal" | "team" | "client" | "employer";
  organisation?: string;
  period: { start: string; end?: string };
  /** A draft is checked by the build but not shown on the site. */
  draft?: boolean;
  featured: boolean;
  order: number;
  role: string;
  overview: string[];
  stack: string[];
  commits?: { own: number; total: number };
  scale?: { label: string; value: string }[];
  countedOn?: string;
  workedOn: { area: string; detail: string }[];
  stories: {
    title: string;
    problem: string;
    decision: string;
    tradeOff: string;
    result: string;
  }[];
  credits?: string;
  images: { src: string; alt: string; caption?: string }[];
  links: { live?: string; admin?: string; repo?: string };
};

export const projectSchema: z.ZodType<Project> = z
  .object({
    slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use kebab-case"),
    name: text,
    tagline: text.max(140),
    type: z.enum(["personal", "team", "client", "employer"]),
    organisation: text.optional(),
    period: z.object({ start: month, end: month.optional() }).strict(),
    draft: z.boolean().optional(),
    featured: z.boolean(),
    order: z.number(),
    role: text,
    overview: z.array(text),
    stack: z.array(text),
    commits: z.object({ own: count, total: count }).strict().optional(),
    scale: z.array(z.object({ label: text, value: text }).strict()).optional(),
    countedOn: z.string().date().optional(),
    workedOn: z.array(z.object({ area: text, detail: text }).strict()),
    stories: z.array(
      z
        .object({
          title: text,
          problem: text,
          decision: text,
          tradeOff: text,
          result: text,
        })
        .strict(),
    ),
    credits: text.optional(),
    images: z.array(
      z.object({ src: text, alt: text, caption: text.optional() }).strict(),
    ),
    links: z
      .object({
        live: z.string().url().optional(),
        admin: z.string().url().optional(),
        repo: z.string().url().optional(),
      })
      .strict(),
  })
  .strict()
  .superRefine((project, ctx) => {
    const fail = (path: (string | number)[], message: string) =>
      ctx.addIssue({ code: z.ZodIssueCode.custom, path, message });

    if (/systech/i.test(project.organisation ?? "") && project.images.length > 0) {
      fail(["images"], "Systech projects must not have images");
    }
    if (project.commits && project.commits.own > project.commits.total) {
      fail(["commits", "own"], "cannot be more than commits.total");
    }
    if ((project.commits || project.scale) && !project.countedOn) {
      fail(["countedOn"], "required with commits or scale");
    }
    if (project.featured && project.stories.length < 2) {
      fail(["stories"], "a featured project needs at least two stories");
    }
    if (project.featured && project.workedOn.length === 0) {
      fail(["workedOn"], "a featured project needs a list of work");
    }
    project.images.forEach((image, index) => {
      if (!image.src.startsWith(`/projects/${project.slug}/`)) {
        fail(["images", index, "src"], `must start with /projects/${project.slug}/`);
      }
    });
  });
