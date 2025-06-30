"use client"

import {motion} from "framer-motion"
import {ArrowDown, Github, Linkedin, Mail, MapPin, ExternalLink, Code, Sparkles} from "lucide-react"
import {Button} from "@/components/ui/button"

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void
}

export function HeroSection({scrollToSection}: HeroSectionProps) {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden">
      {/* Modern geometric background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"/>
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000"/>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-conic from-purple-500/10 via-pink-500/10 to-cyan-500/10 rounded-full blur-3xl animate-spin-slow"/>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="space-y-8">
              <motion.div
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.8}}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-purple-600 dark:text-purple-400">
                  <Sparkles className="w-4 h-4"/>
                  <span>Available for new opportunities</span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span
                    className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
                    Rahim Uddin
                  </span>
                  <br/>
                  <span
                    className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
                    Rafin
                  </span>
                </h1>

                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
                  Full-Stack Software Engineer crafting scalable solutions with modern technologies. Specialized in
                  React, Node.js, and cloud architecture.
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.8, delay: 0.2}}
                className="grid grid-cols-3 gap-6"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">3+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">15+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">100K+</div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Records Handled</div>
                </div>
              </motion.div>

              {/* Contact info */}
              <motion.div
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.8, delay: 0.4}}
                className="flex flex-wrap gap-6 text-sm text-slate-600 dark:text-slate-400"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4"/>
                  <span>Chittagong, Bangladesh</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4"/>
                  <span>rahim.rafin.1@gmail.com</span>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.8, delay: 0.6}}
                className="flex flex-wrap gap-4"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300"
                  onClick={() => scrollToSection("contact")}
                >
                  <Mail className="w-5 h-5 mr-2"/>
                  Get In Touch
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-slate-200 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50 transition-all duration-300 bg-transparent"
                  onClick={() => scrollToSection("projects")}
                >
                  <ExternalLink className="w-5 h-5 mr-2"/>
                  View Works
                </Button>
              </motion.div>

              {/* Social links */}
              <motion.div
                initial={{opacity: 0, y: 30}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.8, delay: 0.8}}
                className="flex gap-4"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-slate-200 dark:border-slate-700 hover:border-purple-500 dark:hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/50 transition-all duration-300"
                  asChild
                >
                  <a href="https://github.com/raf1n" target="_blank" rel="noopener noreferrer">
                    <Github className="w-5 h-5"/>
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 transition-all duration-300"
                  asChild
                >
                  <a href="https://www.linkedin.com/in/rahimuddinrafin00" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5"/>
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Right side - Visual element */}
            <motion.div
              initial={{opacity: 0, scale: 0.8}}
              animate={{opacity: 1, scale: 1}}
              transition={{duration: 1, delay: 0.3}}
              className="relative"
            >
              <div className="relative w-full max-w-md mx-auto">
                {/* Main card */}
                <div
                  className="relative bg-white/10 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 shadow-2xl">
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-cyan-500/10 rounded-3xl"/>

                  <div className="relative z-10 text-center space-y-6">
                    <div
                      className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <Code className="w-12 h-12 text-white"/>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Software Engineer</h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm">
                        Building the future, one line of code at a time
                      </p>
                    </div>

                    <div className="flex justify-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"/>
                      <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse delay-100"/>
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse delay-200"/>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  animate={{y: [-10, 10, -10]}}
                  transition={{duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
                  className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg"
                >
                  <Sparkles className="w-8 h-8 text-white"/>
                </motion.div>

                <motion.div
                  animate={{y: [10, -10, 10]}}
                  transition={{duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut"}}
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg"
                >
                  <Code className="w-6 h-6 text-white"/>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            transition={{duration: 1, delay: 1.2}}
            className="text-center mt-16"
          >
            <Button
              variant="ghost"
              size="lg"
              onClick={() => scrollToSection("about")}
              className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white group"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-sm">Scroll to explore</span>
                <ArrowDown className="w-5 h-5 animate-bounce group-hover:translate-y-1 transition-transform"/>
              </div>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
