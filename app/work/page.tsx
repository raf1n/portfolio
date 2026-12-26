import type { Metadata } from "next";
import { AnimatedBackground } from "@/components/animated-background";
import { Navigation } from "@/components/navigation";
import FooterSection from "@/components/sections/footer-section";
import { WorkExplorer } from "@/components/work/work-explorer";
import { toCardData } from "@/lib/filter-projects";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work - Rahim Uddin Rafin",
  description:
    "Projects by Rahim Uddin Rafin, with the problems, decisions and trade-offs behind them.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col text-foreground relative">
      <AnimatedBackground />
      <Navigation />
      <main className="container mx-auto px-6 pt-36 pb-24 flex-1">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4">Work</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mb-12">
          Systems I have built or helped build. Each case study explains a few
          decisions I made and what they cost.
        </p>
        <WorkExplorer projects={getProjects().map(toCardData)} />
      </main>
      <FooterSection />
    </div>
  );
}
