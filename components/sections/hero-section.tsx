"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Code,
  Terminal,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
}

export function HeroSection({ scrollToSection }: HeroSectionProps) {
  const [text, setText] = useState("");
  const fullText = "Full-Stack Software Engineer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative pt-20 overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-mono text-sm mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                System Online
              </div>

              <h1 className="text-6xl lg:text-8xl font-display font-bold leading-tight mb-4">
                RAHIM <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary relative animate-gradient-x bg-[length:200%_auto]">
                  RAFIN
                  <span className="absolute -inset-1 blur-xl bg-primary/20 -z-10"></span>
                </span>
              </h1>

              <div className="h-8 font-mono text-xl text-muted-foreground flex items-center gap-2">
                <span className="text-primary">{">"}</span>
                {text}
                <span className="animate-pulse w-2 h-5 bg-primary block"></span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-primary text-background hover:bg-primary/90 hover:scale-105 transition-all duration-300 font-mono"
                onClick={() => scrollToSection("projects")}
              >
                <Terminal className="w-4 h-4 mr-2" />
                View_Projects.exe
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 text-primary hover:bg-primary/10 font-mono"
                onClick={() => scrollToSection("contact")}
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact_Me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex gap-6 pt-4"
            >
              {[
                { icon: Github, href: "https://github.com/raf1n" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/rahimuddinrafin00",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors transform hover:scale-110"
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Visual - Tech Stack Holo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Rotating Rings */}
              <div className="absolute inset-0 border-2 border-primary/20 rounded-full animate-spin-slow" />
              <div className="absolute inset-4 border border-accent/20 rounded-full animate-spin-reverse-slow" />
              <div className="absolute inset-12 border border-primary/10 rounded-full animate-pulse" />

              {/* Central Core */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 bg-primary/10 backdrop-blur-md rounded-2xl border border-primary/30 flex items-center justify-center relative transform hover:rotate-12 transition-transform duration-500 group">
                  <Code className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
                  <div className="absolute -inset-2 bg-primary/20 blur-xl -z-10 rounded-full" />
                </div>
              </div>

              {/* Orbiting Icons */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 bg-background border border-border p-2 rounded-lg shadow-lg shadow-accent/20">
                <Cpu className="w-6 h-6 text-accent" />
              </div>
              <div className="absolute bottom-10 right-0 bg-background border border-border p-2 rounded-lg shadow-lg shadow-primary/20">
                <Terminal className="w-6 h-6 text-primary" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-primary/50"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
