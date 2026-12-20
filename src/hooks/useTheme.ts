"use client";

import { useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const key = "profile-theme";
const query = "(prefers-color-scheme: dark)";
const getTheme = (): Theme => document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const subscribe = (callback: () => void) => {
  window.addEventListener("profile-theme-change", callback);
  return () => window.removeEventListener("profile-theme-change", callback);
};
const serverTheme = (): Theme => "light";

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" ? value : null;
  } catch { return null; }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event("profile-theme-change"));
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, serverTheme);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => {
      if (!savedTheme()) applyTheme(media.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  function toggleTheme() {
    const next = getTheme() === "dark" ? "light" : "dark";
    try { localStorage.setItem(key, next); } catch { /* The current page still changes. */ }
    applyTheme(next);
  }
  return { theme, toggleTheme };
}
