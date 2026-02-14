"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Terminal, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "EaseShopping",
    category: "E-Commerce_Platform",
    description:
      "Full-stack e-commerce solution with real-time inventory and admin dashboard.",
    tech: ["Next.js", "Nest.js", "MongoDB", "Tailwind"],
    stats: { users: "1K+", uptime: "99.9%" },
    featured: true,
  },
  {
    title: "Movie API",
    category: "Backend_System",
    description:
      "High-performance API for media management with RBAC and JWT auth.",
    tech: ["Node.js", "Docker", "Redis", "Postgres"],
    stats: { reqs: "10K/day", latency: "<50ms" },
    featured: false,
  },
  {
    title: "Re Cell",
    category: "Marketplace",
    description:
      "Peer-to-peer reselling platform with integrated payment gateway.",
    tech: ["React", "Firebase", "Stripe", "Express"],
    stats: { sales: "$50K+", users: "500+" },
    featured: false,
  },
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-32 relative overflow-hidden bg-background/50"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/50 bg-primary/10 text-primary font-mono text-sm mb-6">
            <Folder className="w-4 h-4" />
            <span className="tracking-widest">PROJECT_DIRECTORY</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-display font-bold">
            Selected{" "}
            <span className="text-accent underline decoration-accent/30 underline-offset-8">
              Works
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Holographic Card */}
              <div className="h-full bg-card/30 backdrop-blur-sm border border-border/50 rounded-xl overflow-hidden hover:border-accent/50 transition-colors duration-300 flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-border/50 bg-secondary/20 flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold font-display text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground mt-1 block">
                      {project.category}
                    </span>
                  </div>
                  <Terminal className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-muted-foreground text-sm mb-6">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6 bg-background/50 p-3 rounded-lg border border-border/30">
                    {Object.entries(project.stats).map(([key, value]) => (
                      <div key={key}>
                        <div className="text-xs text-muted-foreground uppercase">
                          {key}
                        </div>
                        <div className="text-sm font-mono font-bold text-accent">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="text-[10px] font-mono border-primary/20 text-primary/80"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/50"
                      >
                        <ExternalLink className="w-3 h-3 mr-2" /> Demo
                      </Button>
                      <Button size="sm" variant="outline" className="w-full">
                        <Github className="w-3 h-3 mr-2" /> Code
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
