import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "theme"; // "light" | "dark"
const BACKGROUND_KEY = "ui_background_color"; // custom background color

function getSystemTheme() {
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function useTheme() {
  const root = document.documentElement;
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : getSystemTheme();
  });

  const isSystem = useMemo(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved !== "light" && saved !== "dark";
  }, [theme]);

  useEffect(() => {
    // Apply theme to <html> so CSS can target it
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    // If user hasn't chosen a theme manually, react to system changes
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const onChange = () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== "light" && saved !== "dark") {
        setTheme(media.matches ? "dark" : "light");
      }
    };

    // Support older browsers too
    if (media.addEventListener) media.addEventListener("change", onChange);
    else media.addListener(onChange);

    return () => {
      if (media.removeEventListener) media.removeEventListener("change", onChange);
      else media.removeListener(onChange);
    };
  }, []);

  const setLight = () => {
    localStorage.setItem(STORAGE_KEY, "light");
    root.style.setProperty("--app-bg", "#ffffff");
    localStorage.setItem(BACKGROUND_KEY, "#ffffff");
    setTheme("light");
  };

  const setDark = () => {
    localStorage.setItem(STORAGE_KEY, "dark");
    root.style.setProperty("--app-bg", "#1a1a1a");
    localStorage.setItem(BACKGROUND_KEY, "#1a1a1a");
    setTheme("dark");
  };

  const setSystem = () => {
    localStorage.removeItem(STORAGE_KEY);
    setTheme(getSystemTheme());
  };

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    setTheme(next);
  };

  return { theme, toggle, setLight, setDark, setSystem, isSystem };
}
