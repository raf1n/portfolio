"use client";

import * as React from "react";

type Theme = "dark" | "light";

const storageKey = "portfolio-theme";

const ThemeContext = React.createContext<{ theme: Theme; setTheme: (theme: Theme) => void }>({
  theme: "dark",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme>("dark");

  // The script in the layout has already put the saved theme on <html>.
  // Reading it after hydration keeps the first render the same as the server's.
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (document.documentElement.classList.contains("light")) setThemeState("light");
  }, []);

  const setTheme = React.useCallback((next: Theme) => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
    setThemeState(next);
  }, []);

  const value = React.useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => React.useContext(ThemeContext);
