"use client";

import {motion} from "framer-motion";
import {
  Code,
  Database,
  Server,
  Smartphone,
  Shield,
  Wrench,
  Users,
  Globe,
  Cpu,
  Zap,
  Palette,
  Cloud,
} from "lucide-react";
import {Badge} from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Smartphone,
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-500/10 to-cyan-500/10",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "React Query",
      "Material UI",
    ],
    description: "Building responsive and interactive user interfaces",
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-500/10 to-emerald-500/10",
    skills: [
      "Node.js",
      "Express.js",
      "Nest.js",
      "REST API",
      "GraphQL",
      "Microservices",
    ],
    description: "Scalable server-side applications and APIs",
  },
  {
    title: "Database & Storage",
    icon: Database,
    color: "from-purple-500 to-violet-500",
    bgColor: "from-purple-500/10 to-violet-500/10",
    skills: [
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "Firebase",
      "Aggregation Pipelines",
    ],
    description: "Data modeling and database optimization",
  },
  {
    title: "Programming Languages",
    icon: Code,
    color: "from-orange-500 to-red-500",
    bgColor: "from-orange-500/10 to-red-500/10",
    skills: ["JavaScript (ES6+)", "TypeScript", "C++", "Python"],
    description: "Core programming languages and paradigms",
  },
  {
    title: "DevOps & Tools",
    icon: Wrench,
    color: "from-pink-500 to-rose-500",
    bgColor: "from-pink-500/10 to-rose-500/10",
    skills: ["Docker", "Git", "CI/CD", "Vercel", "Postman", "Caching"],
    description: "Development workflow and deployment tools",
  },
  {
    title: "Security & Authentication",
    icon: Shield,
    color: "from-indigo-500 to-purple-500",
    bgColor: "from-indigo-500/10 to-purple-500/10",
    skills: [
      "JWT",
      "OAuth",
      "RBAC",
      "Firebase Auth",
      "Security Best Practices",
    ],
    description: "Secure authentication and authorization systems",
  },
];

const featuredTechnologies = [
  {name: "TypeScript", icon: "📘", category: "Language"},
  {name: "Node.js", icon: "🟢", category: "Backend"},
  {name: "Nest.js", icon: "🐦", category: "Backend"},
  {name: "React.js", icon: "⚛️", category: "Frontend"},
  {name: "Next.js", icon: "▲", category: "Framework"},
  {name: "Tailwind", icon: "🎨", category: "Styling"},
  {name: "MongoDB", icon: "🍃", category: "Database"},
  {name: "PostgreSQL", icon: "🐘", category: "Database"},

];

const additionalSkills = [
  {
    category: "Project Management",
    icon: Users,
    skills: ["Jira", "Trello", "ClickUp", "Agile", "Scrum"],
  },
  {
    category: "Performance",
    icon: Zap,
    skills: ["Optimization", "Caching", "Indexing", "Query Optimization"],
  },
  {
    category: "Design Tools",
    icon: Palette,
    skills: ["Figma", "Responsive Design", "UI/UX Principles"],
  },
  {
    category: "Cloud & Hosting",
    icon: Cloud,
    skills: ["Vercel", "Netlify", "AWS", "Firebase Hosting"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/50"/>

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          viewport={{once: true}}
          className="text-center mb-20"
        >
          <div
            className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Cpu className="w-4 h-4"/>
            Technical Stack
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span
              className="bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Technologies &
            </span>
            <br/>
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
              Tools
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        {/* Featured Technologies */}
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.2}}
          viewport={{once: true}}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Core Technologies
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Primary techs I work with daily
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 max-w-6xl mx-auto">
            {featuredTechnologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{opacity: 0, scale: 0.8}}
                whileInView={{opacity: 1, scale: 1}}
                transition={{duration: 0.6, delay: index * 0.1}}
                viewport={{once: true}}
                className="group"
              >
                <div
                  className="bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 hover:shadow-lg">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {tech.icon}
                  </div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm">
                    {tech.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {tech.category}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Skills Categories */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Technical Expertise
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Organized by development areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{opacity: 0, y: 50}}
                  whileInView={{opacity: 1, y: 0}}
                  transition={{duration: 0.6, delay: categoryIndex * 0.1}}
                  viewport={{once: true}}
                  className="group"
                >
                  <div
                    className="relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 hover:scale-[1.02] transition-all duration-500 h-full">
                    {/* Background gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${category.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                        >
                          <Icon className="w-7 h-7 text-white"/>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                            {category.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            {category.description}
                          </p>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.div
                            key={skill}
                            initial={{opacity: 0, scale: 0.8}}
                            whileInView={{opacity: 1, scale: 1}}
                            transition={{
                              duration: 0.3,
                              delay: categoryIndex * 0.1 + skillIndex * 0.05,
                            }}
                            viewport={{once: true}}
                          >
                            <Badge
                              variant="secondary"
                              className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-200 text-sm py-1 px-3"
                            >
                              {skill}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>

                      {/* Skill count */}
                      <div className="mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500 dark:text-slate-400">
                            Technologies
                          </span>
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {category.skills.length} tools
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.4}}
          viewport={{once: true}}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Additional Skills
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Supporting tools and methodologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {additionalSkills.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.category}
                  initial={{opacity: 0, y: 30}}
                  whileInView={{opacity: 1, y: 0}}
                  transition={{duration: 0.6, delay: index * 0.1}}
                  viewport={{once: true}}
                  className="group"
                >
                  <div
                    className="bg-white/30 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-6 hover:bg-white/50 dark:hover:bg-white/10 transition-all duration-300">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className="w-6 h-6 text-slate-600 dark:text-slate-400"/>
                      <h4 className="font-semibold text-slate-900 dark:text-white">
                        {category.category}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs bg-transparent border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{opacity: 0, y: 30}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 0.6}}
          viewport={{once: true}}
          className="text-center"
        >
          <div
            className="bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  30+
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Technologies
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">
                  6
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Core Areas
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600 dark:text-pink-400 mb-2">
                  3+
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Years Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                  15+
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Projects Built
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
            <Globe className="w-4 h-4"/>
            <span>Always exploring and learning new technologies</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
