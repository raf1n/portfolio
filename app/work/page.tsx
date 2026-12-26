import type { Metadata } from "next";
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
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="page flex-1 pb-20 pt-32">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Work</h1>
        <p className="mb-10 mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Systems I have built or helped build. Every decision has a price, so
          each project also says what it cost.
        </p>
        <WorkExplorer projects={getProjects().map(toCardData)} />
      </main>
      <FooterSection />
    </div>
  );
}
