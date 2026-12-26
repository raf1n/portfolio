"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={`Use the ${next} theme`}
      className="text-muted-foreground md:-mr-3"
    >
      <Moon className="dark:hidden" strokeWidth={1.5} aria-hidden="true" />
      <Sun className="hidden dark:block" strokeWidth={1.5} aria-hidden="true" />
    </Button>
  );
}
