import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "calculator-theme";

function getInitialTheme(): Theme {
  const savedTheme = localStorage.getItem(
    THEME_STORAGE_KEY,
  ) as Theme | null;

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  const prefersDarkTheme = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  return prefersDarkTheme ? "dark" : "light";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    getInitialTheme,
  );

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    localStorage.setItem(
      THEME_STORAGE_KEY,
      theme,
    );
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light"
        ? "dark"
        : "light",
    );
  }

  return {
    theme,
    isDarkTheme: theme === "dark",
    toggleTheme,
  };
}