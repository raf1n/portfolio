"use client"

import {motion} from "framer-motion"
import {ExternalLink, Github, ArrowUpRight, Sparkles} from "lucide-react"
import {Button} from "@/components/ui/button"
import {Badge} from "@/components/ui/badge"

const projects = [
  {
    title: "EaseShopping",
    subtitle: "E-Commerce Platform",
    description:
      "A comprehensive full-stack e-commerce solution featuring advanced admin dashboard, real-time inventory management, and secure payment processing.",
    image: "/placeholder.svg?height=400&width=600",
    technologies: ["Next.js", "Nest.js", "MongoDB", "Tailwind CSS", "SSLCommerz", "Firebase"],
    features: [
      "Real-time inventory management",
      "Advanced admin dashboard",
      "Secure payment gateway integration",
      "MongoDB aggregation pipelines",
    ],
    links: {
      live: "#",
      github: "#",
      admin: "#",
    },
    featured: true,
    stats: {
      users: "1K+",
      transactions: "5K+",
      uptime: "99.9%",
    },
  },
  {
    title: "Movie API",
    subtitle: "Media Management System",
    description:
      "Streamlined API for managing movie and TV show data with secure authentication and role-based access control.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["Node.js", "Nest.js", "MongoDB", "JWT", "Docker"],
    features: ["RESTful API design", "JWT authentication", "Role-based access control", "Docker containerization"],
    links: {
      live: "#",
      github: "#",
    },
    stats: {
      endpoints: "25+",
      requests: "10K+",
      response: "<100ms",
    },
  },
  {
    title: "Re Cell",
    subtitle: "Reselling Platform",
    description:
      "Full-stack phone reselling marketplace with separate dashboards for different user roles and integrated payment system.",
    image: "/placeholder.svg?height=300&width=400",
    technologies: ["React", "Express.js", "MongoDB", "Stripe", "Firebase"],
    features: [
      "Multi-role dashboards",
      "Stripe payment integration",
      "Real-time notifications",
      "Mobile-responsive design",
    ],
    links: {
      live: "#",
      github: "#",
    },
    stats: {
      listings: "500+",
      sales: "2K+",
      rating: "4.8/5",
    },
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/30 to-transparent dark:via-purple-950/30"/>

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          viewport={{once: true}}
          className="text-center mb-20"
        >
          <div
            className="inline-flex items-center gap-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4"/>
            Featured Work
          </div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span
              className="bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Selected
            </span>
            <br/>
            <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            A showcase of full-stack applications built with modern technologies
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          {/* Featured project */}
          <motion.div
            initial={{opacity: 0, y: 50}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.8}}
            viewport={{once: true}}
            className="mb-16"
          >
            <div
              className="relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl overflow-hidden group hover:scale-[1.01] transition-all duration-500">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Project image */}
                <div
                  className="relative overflow-hidden bg-gradient-to-br from-purple-500/20 to-cyan-500/20 p-8 lg:p-12 flex items-center justify-center min-h-[400px]">
                  <div className="relative w-full max-w-md">
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl blur-xl opacity-20"/>
                    <img
                      src={projects[0].image || "/placeholder.svg"}
                      alt={projects[0].title}
                      className="relative z-10 w-full h-auto rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>

                {/* Project details */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div>
                      <div
                        className="flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 font-medium mb-2">
                        <Sparkles className="w-4 h-4"/>
                        Featured Project
                      </div>
                      <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                        {projects[0].title}
                      </h3>
                      <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">{projects[0].subtitle}</p>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{projects[0].description}</p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                      {Object.entries(projects[0].stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-xl font-bold text-purple-600 dark:text-purple-400">{value}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {projects[0].technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <Button
                        className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
                        <ExternalLink className="w-4 h-4 mr-2"/>
                        Live Demo
                      </Button>
                      <Button variant="outline" className="border-slate-200 dark:border-slate-700 bg-transparent">
                        <Github className="w-4 h-4 mr-2"/>
                        Code
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Other projects grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.slice(1).map((project, index) => (
              <motion.div
                key={project.title}
                initial={{opacity: 0, y: 50}}
                whileInView={{opacity: 1, y: 0}}
                transition={{duration: 0.6, delay: index * 0.2}}
                viewport={{once: true}}
                className="group"
              >
                <div
                  className="relative bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-500 h-full">
                  {/* Project image */}
                  <div
                    className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 p-6 min-h-[200px] flex items-center justify-center">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-auto rounded-xl shadow-lg"
                    />
                    <div className="absolute top-4 right-4">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800"
                      >
                        <ArrowUpRight className="w-4 h-4"/>
                      </Button>
                    </div>
                  </div>

                  {/* Project details */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{project.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{project.subtitle}</p>
                      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {Object.entries(project.stats).map(([key, value]) => (
                        <div key={key}>
                          <div className="text-sm font-bold text-cyan-600 dark:text-cyan-400">{value}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge
                          variant="secondary"
                          className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                        >
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                        <ExternalLink className="w-3 h-3 mr-1"/>
                        Demo
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 text-xs bg-transparent">
                        <Github className="w-3 h-3 mr-1"/>
                        Code
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
