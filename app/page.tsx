import { Navigation } from "@/components/navigation";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import FooterSection from "@/components/sections/footer-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { toCardData } from "@/lib/filter-projects";
import { getFeaturedProjects } from "@/lib/projects";

export default function Portfolio() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection projects={getFeaturedProjects().slice(0, 3).map(toCardData)} />
        <EducationSection />
        <ContactSection />
      </main>
      <FooterSection />
    </>
  );
}
