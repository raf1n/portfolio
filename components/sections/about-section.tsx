"use client";

import { motion } from "framer-motion";
import { Code, Heart, Sparkles } from "lucide-react";
import Image from "next/image";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-32 relative overflow-hidden bg-secondary/5"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-center">
            {/* Avatar / Visual */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="relative bg-card border border-border rounded-2xl p-2 rotate-3 group-hover:rotate-0 transition-transform duration-500">
                <div className="aspect-square rounded-xl overflow-hidden">
                  <Image
                    src="/me.PNG"
                    alt="Rahim Uddin Rafin"
                    width={400}
                    height={400}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 bg-background border border-primary/50 p-2 rounded-lg shadow-lg">
                  <Code className="w-6 h-6 text-primary" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-background border border-accent/50 p-2 rounded-lg shadow-lg">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary font-mono text-xs">
                <Sparkles className="w-3 h-3" />
                <span>BIO_DATA_LOADED</span>
              </div>

              <h2 className="text-4xl font-display font-bold">
                About{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Me
                </span>
              </h2>

              <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed text-lg">
                <p>
                  Versatile Software Engineer skilled in frontend and backend
                  development, scalable system design, and performance
                  optimization. Passionate about solving complex problems and
                  building efficient, user-centric software solutions in a
                  collaborative environment.
                </p>
                <p>
                  When I'm not coding, I stay informed by actively browsing
                  platforms like Dev Community and Medium. I'm also passionate
                  about Machine Learning & Data Mining, and I believe in the
                  power of code to solve real-world problems.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-background/50 border border-border/50 p-4 rounded-lg hover:border-primary/50 transition-colors">
                  <h3 className="font-mono text-xs text-primary mb-1 uppercase tracking-wider">
                    Location
                  </h3>
                  <p className="text-foreground font-display font-bold">
                    Bangladesh
                  </p>
                </div>
                <div className="bg-background/50 border border-border/50 p-4 rounded-lg hover:border-accent/50 transition-colors">
                  <h3 className="font-mono text-xs text-accent mb-1 uppercase tracking-wider">
                    Status
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-foreground font-display font-bold">
                      Online
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
