import { Section } from "./section";

const experiences = [
  {
    company: "Systech Digital Limited",
    role: "Software Engineer",
    period: "March 2024 to present",
    location: "Dhaka, Bangladesh (remote)",
    highlights: [
      "Designed much of the management system for the Bangladesh Red Crescent Society, cut query times by 50% and made the API 80% faster",
      "Built live dashboards with React Query, raising system throughput by 30%",
      "Used PostgreSQL indexes and Redis caching to handle more than 100,000 records",
    ],
    tech: ["TypeScript", "React", "React Query", "NestJS", "PostgreSQL", "Redis", "BullMQ"],
  },
  {
    company: "AyyKori Digital Ltd",
    role: "Junior MERN Stack Developer",
    period: "August to December 2023",
    location: "Dhaka, Bangladesh (on site)",
    highlights: [
      "Led development of an HR dashboard and made its interface 25% more responsive",
      "Cut query times by 40% in Express APIs, using MongoDB aggregation",
      "Brought the web app to mobile with a React Native WebView",
    ],
    tech: ["Next.js", "Tailwind CSS", "Redux Toolkit", "Express", "MongoDB", "React Native"],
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
