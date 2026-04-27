"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme, AppTheme } from "../theme";

type ThemeCtx = {
  isDark: boolean;
  toggleTheme: () => void;
};

const ThemeCtx = createContext<ThemeCtx>({ isDark: false, toggleTheme: () => {} });

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    if (stored === "dark") setIsDark(true);
    else if (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () =>
    setIsDark((prev) => {
      localStorage.setItem("theme", !prev ? "dark" : "light");
      return !prev;
    });

  const theme: AppTheme = mounted ? (isDark ? darkTheme : lightTheme) : lightTheme;

  return (
    <ThemeCtx.Provider value={{ isDark: mounted ? isDark : false, toggleTheme }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeCtx.Provider>
  );
}

export const useAppTheme = () => useContext(ThemeCtx);
