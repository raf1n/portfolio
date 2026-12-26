import { Section } from "./section";

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg font-medium">BSc in Computer Science and Engineering</h3>
        <p className="font-mono text-sm text-subtle">2018 to 2022</p>
      </div>
      <p className="mt-1 text-muted-foreground">
        International Islamic University Chittagong
      </p>
    </Section>
  );
}
