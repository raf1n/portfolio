import { Section } from "./section";

const email = "rahim.rafin.1@gmail.com";

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
        I&apos;m open to new contracts and collaboration. Email is the best way
        to reach me, and I usually reply within a day.
      </p>
      <a
        href={`mailto:${email}`}
        className="text-link mt-6 inline-block break-all text-2xl font-medium sm:text-3xl"
      >
        {email}
      </a>
      <ul className="mt-8 flex gap-6 text-muted-foreground">
        <li>
          <a href="https://github.com/raf1n" className="text-link">
            GitHub
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/rahimuddinrafin00" className="text-link">
            LinkedIn
          </a>
        </li>
      </ul>
    </Section>
  );
}
