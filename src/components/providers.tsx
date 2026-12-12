"use client";

import { ThemeProvider, type IanthinaTheme } from "@ianthina/ui";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ThemeContextValue = {
  theme: IanthinaTheme;
  setTheme: (theme: IanthinaTheme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useSiteTheme() {
  const value = useContext(ThemeContext);
  if (!value) {
    throw new Error("useSiteTheme must be used within Providers");
  }
  return value;
}

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<IanthinaTheme>("system");

  const setTheme = useCallback((next: IanthinaTheme) => {
    setThemeState(next);
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <ThemeProvider theme={theme} className="site-root">
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
}
