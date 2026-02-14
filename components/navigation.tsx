"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

interface NavigationProps {
  scrollToSection: (sectionId: string) => void;
}

export function Navigation({ scrollToSection }: NavigationProps) {
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState("");

  // Transform background opacity based on scroll
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.8]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.2]);

  const navItems = ["About", "Experience", "Skills", "Projects", "Contact"];

  return (
    <motion.nav
      style={{
        backgroundColor: `rgba(11, 12, 16, ${bgOpacity})`,
        borderColor: `rgba(102, 252, 241, ${borderOpacity})`,
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-transparent backdrop-blur-md transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div
          className="text-2xl font-display font-bold relative group cursor-pointer"
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollToSection("hero")}
        >
          <span className="text-foreground group-hover:text-primary transition-colors duration-300">
            &lt;Rafin /&gt;
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
        </motion.div>

        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-primary opacity-0 group-hover:opacity-100 mr-1 transition-opacity duration-300">
                0{navItems.indexOf(item) + 1}.
              </span>
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
            </motion.button>
          ))}

          <div className="h-6 w-[1px] bg-border mx-4" />
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button - Simplified for now */}
        <div className="md:hidden">
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  );
}
