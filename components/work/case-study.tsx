import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatDate, formatPeriod, projectTypeLabels } from "@/lib/project-format";
import type { Project } from "@/lib/project-schema";

export function CaseStudy({ project, next }: { project: Project; next?: Project }) {
  const facts = [
    { label: "Role", value: project.role },
    {
      label: "For",
      value: project.organisation ?? `${projectTypeLabels[project.type]} project`,
    },
    { label: "Period", value: formatPeriod(project.period) },
  ];
  const figures = [
    ...(project.scale ?? []),
    ...(project.commits
      ? [
          {
            label: "My commits",
            value: `${project.commits.own.toLocaleString("en")} of ${project.commits.total.toLocaleString("en")}`,
          },
        ]
      : []),
  ];
  const links = [
    { label: "Visit the site", href: project.links.live },
    { label: "Open the admin and seller panel", href: project.links.admin },
    { label: "See the code", href: project.links.repo },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href));

  return (
    <article>
      <header className="page">
        <Link href="/work" className="text-link text-sm text-muted-foreground">
          All work
        </Link>
        <h1 className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>
        <dl className="mt-10 grid gap-6 border-t pt-6 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-subtle">{fact.label}</dt>
              <dd className="mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {project.overview.length > 0 && (
        <Part title="Overview">
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Part>
      )}

      {figures.length > 0 && (
        <Part title="Size">
          <dl className="grid grid-cols-2 gap-6 md:grid-cols-3">
            {figures.map((figure) => (
              <div key={figure.label}>
                <dt className="text-sm text-subtle">{figure.label}</dt>
                <dd className="mt-1 text-xl font-medium tabular-nums">{figure.value}</dd>
              </div>
            ))}
          </dl>
          {project.countedOn && (
            <p className="mt-6 text-sm text-subtle">
              Counted on {formatDate(project.countedOn)}
            </p>
          )}
        </Part>
      )}

      {project.workedOn.length > 0 && (
        <Part title="What I worked on">
          <dl className="-my-4 divide-y">
            {project.workedOn.map((work) => (
              <div
                key={work.area}
                className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"
              >
                <dt className="font-medium">{work.area}</dt>
                <dd className="leading-relaxed text-muted-foreground">{work.detail}</dd>
              </div>
            ))}
          </dl>
        </Part>
      )}

      {project.stories.length > 0 && (
        <Part title="Decisions">
          <div className="space-y-16">
            {project.stories.map((story) => (
              <section key={story.title}>
                <h3 className="text-2xl font-medium tracking-tight">{story.title}</h3>
                <dl className="mt-6 max-w-2xl space-y-6 leading-relaxed">
                  <StoryPart label="Problem">{story.problem}</StoryPart>
                  <StoryPart label="Decision">{story.decision}</StoryPart>
                  <div className="border-l-2 border-signal pl-4">
                    <dt className="text-sm font-medium text-signal">What it cost</dt>
                    <dd className="mt-1">{story.tradeOff}</dd>
                  </div>
                  <StoryPart label="Result">{story.result}</StoryPart>
                </dl>
              </section>
            ))}
          </div>
        </Part>
      )}

      {project.images.length > 0 && (
        <Part title="Screens">
          <div className="space-y-8">
            {project.images.map((image) => (
              <figure key={image.src}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1600}
                  height={1000}
                  className="h-auto w-full rounded-xl border"
                />
                {image.caption && (
                  <figcaption className="mt-3 text-sm text-subtle">
                    {image.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </Part>
      )}

      {project.stack.length > 0 && (
        <Part title="Built with">
          <p className="text-lg">{project.stack.join(", ")}</p>
        </Part>
      )}

      {project.credits && (
        <Part title="Credits">
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            {project.credits}
          </p>
        </Part>
      )}

      {links.length > 0 && (
        <Part title="Links">
          <ul className="flex flex-wrap gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Part>
      )}

      {next && (
        <Part title="Next project">
          <Link
            href={`/work/${next.slug}`}
            className="text-link text-2xl font-medium tracking-tight"
          >
            {next.name}
          </Link>
          <p className="mt-3 max-w-xl text-muted-foreground">{next.tagline}</p>
        </Part>
      )}
    </article>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="page mt-16">
      <div className="grid gap-6 border-t pt-8 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <h2 className="text-lg font-medium">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function StoryPart({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-medium text-subtle">{label}</dt>
      <dd className="mt-1 text-muted-foreground">{children}</dd>
    </div>
  );
}
