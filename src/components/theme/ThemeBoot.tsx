import { useEffect } from "react";

export type BtpTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "btp-theme";

export function getInitialTheme(): BtpTheme {
  if (typeof window === "undefined") return "light";

  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyTheme(theme: BtpTheme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export default function ThemeBoot() {
  useEffect(() => {
    applyTheme(getInitialTheme());
  }, []);

  return null;
}
