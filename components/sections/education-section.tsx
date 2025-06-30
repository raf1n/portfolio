"use client"

import {motion} from "framer-motion"
import {GraduationCap, Calendar} from "lucide-react"
import {Card, CardHeader, CardTitle, CardDescription} from "@/components/ui/card"
import {Badge} from "@/components/ui/badge"

const education = [
  {
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "International Islamic University Chittagong",
    period: "2018 - 2022",
    grade: "CGPA 3.39 Out of 4.00",
  },
  // {
  //   degree: "Higher Secondary School Certificate | Science",
  //   institution: "Islamia University College",
  //   period: "2015 - 2017",
  //   grade: "GPA 3.67 Out of 5.00",
  // },
]

export function EducationSection() {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 50}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.8}}
          viewport={{once: true}}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-cyan-400">
            Education
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, x: index % 2 === 0 ? -50 : 50}}
              whileInView={{opacity: 1, x: 0}}
              transition={{duration: 0.8, delay: index * 0.2}}
              viewport={{once: true}}
              className="mb-8"
            >
              <Card
                className="bg-white/50 border-slate-200 backdrop-blur-sm hover:bg-white/70 dark:bg-slate-800/50 dark:border-slate-700 dark:hover:bg-slate-800/70 transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-purple-600 dark:text-purple-400 mb-2">{edu.degree}</CardTitle>
                      <CardDescription className="text-slate-600 dark:text-slate-300 flex items-center gap-2">
                        <GraduationCap className="w-4 h-4"/>
                        {edu.institution}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="border-cyan-500 text-cyan-600 dark:text-cyan-400 mb-2">
                        <Calendar className="w-4 h-4 mr-2"/>
                        {edu.period}
                      </Badge>
                      {/*<div className="text-sm text-slate-500 dark:text-slate-400">{edu.grade}</div>*/}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
