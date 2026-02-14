"use client";

import { motion } from "framer-motion";
import { Calendar, Briefcase, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    company: "Tech_Corp_Inc",
    role: "Senior_Full_Stack_Engineer",
    period: "2023 - Present",
    description:
      "Leading the development of scalable microservices and frontend architecture. Improved system performance by 40%.",
    tech: ["React", "Node.js", "AWS", "Docker"],
    active: true,
  },
  {
    company: "Innovative_Solutions",
    role: "Software_Developer",
    period: "2021 - 2023",
    description:
      "Developed and maintained multiple client-facing applications. Collaborated with cross-functional teams to deliver features.",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    active: false,
  },
  {
    company: "StartUp_One",
    role: "Junior_Developer",
    period: "2020 - 2021",
    description:
      "Assisted in building MVP for a fintech startup. Implemented responsive UI components and API integrations.",
    tech: ["JavaScript", "React", "Firebase"],
    active: false,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/50 bg-accent/10 text-accent font-mono text-sm mb-6">
            <Briefcase className="w-4 h-4" />
            <span className="tracking-widest">SYSTEM_LOGS</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold">
            Career <span className="text-foreground">Timeline</span>
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-border/50 hover:border-primary/50 transition-colors group"
            >
              {/* Timeline Dot */}
              <div
                className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 border-background ${exp.active ? "bg-primary animate-pulse" : "bg-muted-foreground"} group-hover:bg-primary transition-colors`}
              />

              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-primary/30 hover:bg-card/80 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold font-display text-primary flex items-center gap-2">
                      {exp.role}
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </h3>
                    <div className="text-lg font-mono text-foreground mt-1">
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="font-mono text-xs text-primary bg-primary/10 hover:bg-primary/20"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
