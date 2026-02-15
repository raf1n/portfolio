"use client";

import { motion } from "framer-motion";
import { Calendar, Briefcase, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    company: "Systech_Digital_Limited",
    role: "Software_Engineer",
    period: "March 2024 - Present",
    location: "Dhaka, Bangladesh (Remote)",
    description:
      "Engineered and optimized a React.js + NestJS-based MIS system for Bangladesh Red Crescent Society, reducing database query execution time by 50% and improving API response speed by 80%. Developed real-time interactive dashboards using React Query, improving system efficiency by 30%. Integrated PostgreSQL indexing and caching strategies, ensuring smooth handling of 100K+ records.",
    tech: [
      "TypeScript",
      "React.js",
      "React Query",
      "NestJS",
      "PostgreSQL",
      "Redis",
      "BullMQ",
    ],
    active: true,
  },
  {
    company: "AyyKori_Digital_Ltd",
    role: "Junior_MERN_Stack_Developer",
    period: "August 2023 - December 2023",
    location: "Dhaka, Bangladesh (Onsite)",
    description:
      "Led full-stack development of HRM and management dashboards, leveraging Next.js, Tailwind, and Redux Toolkit, improving UI responsiveness by 25%. Developed and optimized Express.js APIs with MongoDB Aggregation Pipelines, reducing query execution time by 40%. Integrated Trusted Web Activities (TWA) using React Native WebView.",
    tech: [
      "Next.js",
      "Tailwind",
      "Redux Toolkit",
      "Express.js",
      "MongoDB",
      "React Native",
    ],
    active: false,
  },
  {
    company: "Rich_IT",
    role: "Full_Stack_Developer_Intern",
    period: "December 2022 - May 2023",
    location: "Chittagong, Bangladesh (Onsite)",
    description:
      "Built a full-stack e-commerce platform using Next.js, Nest.js, Redux, and MongoDB, handling thousands of transactions efficiently. Designed a role-based access control (RBAC) system, ensuring secure authentication with JWT and Firebase.",
    tech: [
      "Next.js",
      "Nest.js",
      "Redux",
      "MongoDB",
      "TypeScript",
      "Material UI",
    ],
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
