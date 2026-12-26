import { Section } from "./section";

const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "C++"] },
  { group: "Back end", items: ["Node.js", "NestJS", "Express", "REST APIs"] },
  {
    group: "Data and cloud",
    items: ["PostgreSQL", "MongoDB", "Redis", "Firebase", "AWS", "Docker"],
  },
  {
    group: "Front end",
    items: ["React", "Next.js", "Redux Toolkit", "React Query", "Tailwind CSS", "Material UI"],
  },
  { group: "Sign-in and access", items: ["JWT", "OAuth", "Role-based access"] },
  {
    group: "Tools",
    items: ["Git", "CI/CD", "Vercel", "Postman", "Jira", "Trello", "ClickUp"],
  },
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
