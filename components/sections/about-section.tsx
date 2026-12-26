import Image from "next/image";
import { Section } from "./section";

export function AboutSection() {
  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-start">
        <div className="max-w-xl space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>
            Most of my work is behind the screen. I have worked on the
            management system of the Bangladesh Red Crescent Society, a weather
            platform and a service for checking national ID details. I also
            build the web apps on top of them.
          </p>
          <p>
            I like problems where the hard part is deciding what should happen
            when something goes wrong. Away from work I read Dev Community and
            Medium, and I&apos;m interested in machine learning and data mining.
          </p>
        </div>
        <Image
          src="/me.PNG"
          alt="Cartoon portrait of Rahim Uddin Rafin at a desk with laptops"
          width={320}
          height={320}
          className="size-40 shrink-0 rounded-xl sm:ml-auto"
        />
      </div>
    </Section>
  );
}
