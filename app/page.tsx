import { Navigation } from "@/components/navigation";
import { AnimatedBackground } from "@/components/animated-background";
import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { EducationSection } from "@/components/sections/education-section";
import { ContactSection } from "@/components/sections/contact-section";
import FooterSection from "@/components/sections/footer-section";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden transition-colors duration-300 relative">
      <AnimatedBackground />
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
}
