import { Section } from "./section";

const skills = [
  { group: "Back end", items: ["Node.js", "NestJS", "Express", "REST APIs", "WebSockets"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "TimescaleDB", "TypeORM"] },
  {
    group: "Systems",
    items: ["Redis", "BullMQ", "Event-driven architecture", "Distributed systems"],
  },
  {
    group: "DevOps and cloud",
    items: ["Docker", "Nginx", "AWS (EC2, S3, IAM)", "GitHub Actions", "VPS deployment"],
  },
  { group: "Testing", items: ["Jest", "Vitest"] },
  {
    group: "Front end",
    items: ["React", "Next.js", "React Query", "Redux Toolkit", "Tailwind CSS"],
  },
  { group: "Languages", items: ["TypeScript", "JavaScript", "C++"] },
];

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills">
      <dl className="-my-4 divide-y">
        {skills.map(({ group, items }) => (
          <div key={group} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="text-subtle">{group}</dt>
            <dd>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
