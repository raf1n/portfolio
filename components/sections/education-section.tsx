"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";

const education = [
  {
    school: "International Islamic University Chittagong",
    degree: "B.Sc in Computer Science & Engineering",
    period: "2018 - 2022",
    description: "",
  },
  // {
  //   school: "Islamia_University_College",
  //   degree: "Higher_Secondary_School_Certificate",
  //   period: "2015 - 2017",
  //   description:
  //     "Higher Secondary School Certificate in Science. GPA 3.67 out of 5.00.",
  // },
  // {
  //   school: "Bangladesh_Bank_Colony_High_School",
  //   degree: "Secondary_School_Certificate",
  //   period: "2013 - 2015",
  //   description:
  //     "Secondary School Certificate in Science. GPA 4.94 out of 5.00.",
  // },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 relative overflow-hidden bg-background"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/50 bg-accent/10 text-accent font-mono text-sm mb-6">
            <Award className="w-4 h-4" />
            <span className="tracking-widest">KNOWLEDGE_BASE</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-display font-bold">
            Education <span className="text-muted-foreground">&</span> Learning
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card/40 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-accent/30 hover:bg-card/60 transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row justify-between gap-4 mb-2 min-w-0">
                <div className="min-w-0">
                  <h3 className="text-lg font-bold font-display text-primary group-hover:text-accent transition-colors break-words">
                    {edu.degree}
                  </h3>
                  <div className="font-mono text-sm text-muted-foreground break-words">
                    @{edu.school}
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-accent bg-accent/10 px-3 py-1 rounded-full h-fit w-fit border border-accent/20">
                  <Calendar className="w-3 h-3" />
                  {edu.period}
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mt-2 border-l-2 border-border/50 pl-4">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
