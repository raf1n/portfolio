"use client"

import {motion} from "framer-motion"
import {Building, MapPin, Calendar, TrendingUp, Code2} from "lucide-react"
import {Badge} from "@/components/ui/badge"

const experiences = [
  {
    title: "Software Engineer",
    company: "Systech Digital Limited",
    location: "Dhaka, Bangladesh (Remote)",
    period: "March 2024 – Present",
    type: "Full-time",
    achievements: [
      {
        text: "Engineered and optimized a React.js + NestJS-based MIS system for Bangladesh Red Crescent Society",
        metrics: "50% faster queries, 80% improved API response",
      },
      {
        text: "Developed real-time interactive dashboards using React Query",
        metrics: "30% system efficiency improvement",
      },
      {
        text: "Integrated PostgreSQL indexing and caching strategies",
        metrics: "100K+ records handled smoothly",
      },
    ],
    technologies: ["React.js", "NestJS", "PostgreSQL", "React Query"],
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Junior MERN Stack Developer",
    company: "AyyKori Digital Ltd",
    location: "Dhaka, Bangladesh (Onsite)",
    period: "August 2023 – December 2023",
    type: "Full-time",
    achievements: [
      {
        text: "Led full-stack development of HRM and management dashboards",
        metrics: "25% UI responsiveness improvement",
      },
      {
        text: "Developed and optimized Express.js APIs with MongoDB Aggregation Pipelines",
        metrics: "40% query execution time reduction",
      },
      {
        text: "Integrated Trusted Web Activities (TWA) using React Native WebView",
        metrics: "Enhanced mobile web experience",
      },
    ],
    technologies: ["Next.js", "Express.js", "MongoDB", "Redux Toolkit"],
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Full Stack Developer Intern",
    company: "Rich IT",
    location: "Chittagong, Bangladesh (Onsite)",
    period: "December 2022 – May 2023",
    type: "Internship",
    achievements: [
      {
        text: "Built a full-stack e-commerce platform using Next.js, Nest.js, Redux, and MongoDB",
        metrics: "Thousands of transactions handled",
      },
      {
        text: "Designed a role-based access control (RBAC) system",
        metrics: "Secure JWT and Firebase authentication",
      },
      {
        text: "Gained experience in modern web technologies",
        metrics: "TypeScript, Material UI, MongoDB aggregation",
      },
    ],
    technologies: ["Next.js", "Nest.js", "MongoDB", "Material UI"],
    color: "from-green-500 to-emerald-500",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          viewport={{once: true}}
          className="text-center mb-20"
        >
          <div
            className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <TrendingUp className="w-4 h-4"/>
            Career Journey
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span
              className="bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Professional
            </span>
            <br/>
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Building scalable solutions and driving innovation across different organizations
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div
              className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-cyan-500 to-green-500 hidden lg:block"/>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{opacity: 0, x: -50}}
                  whileInView={{opacity: 1, x: 0}}
                  transition={{duration: 0.8, delay: index * 0.2}}
                  viewport={{once: true}}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute left-6 top-8 w-4 h-4 bg-white dark:bg-slate-900 border-4 border-purple-500 rounded-full hidden lg:block"/>

                  {/* Content card */}
                  <div className="lg:ml-20">
                    <div
                      className="relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 hover:scale-[1.01] transition-all duration-500 group">
                      {/* Background gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}
                      />

                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div
                                className={`w-10 h-10 bg-gradient-to-br ${exp.color} rounded-xl flex items-center justify-center`}
                              >
                                <Building className="w-5 h-5 text-white"/>
                              </div>
                              <div>
                                <h3 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white">
                                  {exp.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 font-medium">{exp.company}</p>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4"/>
                                <span>{exp.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4"/>
                                <span>{exp.period}</span>
                              </div>
                            </div>
                          </div>

                          <Badge
                            variant="secondary"
                            className={`bg-gradient-to-r ${exp.color} text-white border-0 px-3 py-1`}
                          >
                            {exp.type}
                          </Badge>
                        </div>

                        {/* Achievements */}
                        <div className="space-y-4 mb-6">
                          {exp.achievements.map((achievement, i) => (
                            <div key={i} className="flex gap-3">
                              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"/>
                              <div className="flex-1">
                                <p className="text-slate-700 dark:text-slate-300 mb-1">{achievement.text}</p>
                                <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                                  {achievement.metrics}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge
                              key={tech}
                              variant="outline"
                              className="bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                            >
                              <Code2 className="w-3 h-3 mr-1"/>
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
