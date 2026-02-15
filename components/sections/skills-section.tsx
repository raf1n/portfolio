"use client";

import { motion } from "framer-motion";
import { Database, Server, Terminal, Cpu, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const skillsData = [
  {
    category: "Languages",
    icon: Cpu,
    skills: ["C++", "JavaScript (ES6+)", "TypeScript"],
    color: "text-amber-400",
    border: "border-amber-500/50",
    bg: "bg-amber-500/10",
  },
  {
    category: "Frontend_Architecture",
    icon: Layers,
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "RTK",
      "React Query",
      "Material UI",
    ],
    color: "text-cyan-400",
    border: "border-cyan-500/50",
    bg: "bg-cyan-500/10",
  },
  {
    category: "Backend_Systems",
    icon: Server,
    skills: ["Node.js", "Express.js", "Nest.js", "REST APIs"],
    color: "text-purple-400",
    border: "border-purple-500/50",
    bg: "bg-purple-500/10",
  },
  {
    category: "Database_&_Cloud",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Redis", "AWS", "Firebase"],
    color: "text-pink-400",
    border: "border-pink-500/50",
    bg: "bg-pink-500/10",
  },
  {
    category: "Security_&_Auth",
    icon: Terminal,
    skills: ["JWT", "OAuth", "RBAC"],
    color: "text-red-400",
    border: "border-red-500/50",
    bg: "bg-red-500/10",
  },
  {
    category: "DevOps_&_Tools",
    icon: Terminal,
    skills: [
      "Git",
      "Vercel",
      "Docker",
      "Postman",
      "CI/CD",
      "Caching",
      "Jira",
      "Trello",
      "ClickUp",
    ],
    color: "text-emerald-400",
    border: "border-emerald-500/50",
    bg: "bg-emerald-500/10",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Circuit Board Background Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(#45A29E 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/50 bg-accent/10 text-accent font-mono text-sm mb-6">
            <Cpu className="w-4 h-4" />
            <span className="tracking-widest">SYSTEM_CAPABILITIES</span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
            Technical <span className="text-primary">Arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillsData.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div
                className={`h-full bg-card/50 backdrop-blur-md border border-border p-8 rounded-xl hover:border-primary/50 transition-all duration-300 relative overflow-hidden`}
              >
                {/* Glitch hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`p-3 rounded-lg ${category.bg} ${category.color} border ${category.border} relative`}
                  >
                    <category.icon className="w-6 h-6" />
                    <div className="absolute inset-0 blur-md opacity-50 bg-current"></div>
                  </div>
                  <h3 className="text-xl font-mono font-bold text-foreground">
                    {">"} {category.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="bg-background/50 border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors font-mono text-xs py-1 px-3"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>

                {/* Decorative corner markers */}
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary/30 rounded-tr opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary/30 rounded-bl opacity-50"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Command Center */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 max-w-3xl mx-auto"
        >
          <div className="bg-slate-950 rounded-lg border border-slate-800 p-4 font-mono text-sm text-slate-400 shadow-2xl">
            <div className="flex gap-2 mb-4 border-b border-slate-800 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-2 text-xs opacity-50">user@portfolio:~</span>
            </div>
            <div className="space-y-2">
              <p>
                <span className="text-primary">➜</span>{" "}
                <span className="text-accent">~</span>{" "}
                <span className="text-accent">init</span> exploration_protocol
              </p>
              <p className="text-slate-500">Loading modules...</p>
              <div className="w-full bg-slate-900 h-1 mt-2 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[85%] animate-pulse"></div>
              </div>
              <p className="text-primary mt-2">
                Success: All systems operational.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
