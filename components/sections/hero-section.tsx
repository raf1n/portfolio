import Link from "next/link";
import { AlertChart } from "@/components/alert-chart";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="page flex min-h-[92svh] items-center pb-16 pt-28"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            I build back ends that stay correct when things fail
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            I&apos;m Rahim Uddin Rafin, a software engineer in Bangladesh, with
            more than 3 years of experience. I work on APIs, queues and
            databases, and on the web apps that use them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/work">See my work</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/#contact">Contact me</Link>
            </Button>
          </div>
        </div>
        <AlertChart />
      </div>
    </section>
  );
}
