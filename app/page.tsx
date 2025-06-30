"use client";
import {Navigation} from "@/components/navigation";
import {AnimatedBackground} from "@/components/animated-background";
import {HeroSection} from "@/components/sections/hero-section";
import {AboutSection} from "@/components/sections/about-section";
import {ExperienceSection} from "@/components/sections/experience-section";
import {SkillsSection} from "@/components/sections/skills-section";
import {ProjectsSection} from "@/components/sections/projects-section";
import {EducationSection} from "@/components/sections/education-section";
import {ContactSection} from "@/components/sections/contact-section";

export default function Portfolio() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({behavior: "smooth"});
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 text-slate-900 dark:text-white overflow-hidden transition-colors duration-300">
      <AnimatedBackground/>
      <Navigation scrollToSection={scrollToSection}/>
      <HeroSection scrollToSection={scrollToSection}/>
      <AboutSection/>
      <ExperienceSection/>
      <SkillsSection/>
      <ProjectsSection/>
      <EducationSection/>
      <ContactSection/>

      {/* Footer */}
      <footer
        className="py-8 border-t border-slate-200 dark:border-slate-700/50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Rahim Uddin Rafin.
          </p>
        </div>
      </footer>
    </div>
  );
}
