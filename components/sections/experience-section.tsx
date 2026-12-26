import { Section } from "./section";

const experiences = [
  {
    company: "Systech Digital Limited",
    role: "Software Engineer",
    period: "March 2024 to present",
    location: "Remote",
    highlights: [
      "Made selected API endpoints up to 80% faster by fixing bottlenecks and improving database access",
      "Cut slow PostgreSQL queries by up to 50% with indexes and better queries and relations",
      "Built live dashboards with React, React Query and WebSockets",
      "Designed PostgreSQL schemas that stay fast with more than 100,000 records",
      "Moved emails, webhooks, notifications and data exports into BullMQ background jobs",
      "Work in a remote team spread across time zones",
    ],
    tech: ["TypeScript", "React", "React Query", "NestJS", "PostgreSQL", "Redis", "BullMQ", "WebSockets"],
  },
  {
    company: "AyyKori Digital Ltd",
    role: "Junior MERN Developer",
    period: "August to December 2023",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Built HR and admin dashboards with Next.js, Redux Toolkit and Tailwind CSS",
      "Made selected MongoDB aggregation queries up to 40% faster by restructuring them",
      "Built REST APIs with Express and MongoDB for reports and complex data",
      "Built reusable components and gave the front end a clearer structure for its state",
    ],
    tech: ["Next.js", "Tailwind CSS", "Redux Toolkit", "Express", "MongoDB"],
  },
  {
    company: "Rich IT",
    role: "Full-Stack Developer Intern",
    period: "December 2022 to May 2023",
    location: "Chittagong, Bangladesh (on site)",
    highlights: [
      "Built an online shop that processed thousands of transactions",
      "Designed sign-in and role-based access with JWT and Firebase",
      "Worked with Next.js, NestJS and MongoDB pipelines",
    ],
    tech: ["Next.js", "NestJS", "Redux", "MongoDB", "TypeScript", "Material UI"],
  },
];

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {experiences.map((job) => (
          <li key={job.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-lg font-medium">
                {job.role}, {job.company}
              </h3>
              <p className="font-mono text-sm text-subtle">{job.period}</p>
            </div>
            <p className="mt-1 text-sm text-subtle">{job.location}</p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-subtle">
              {job.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-subtle">{job.tech.join(", ")}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
