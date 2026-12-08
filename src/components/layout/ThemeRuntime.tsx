import { useEffect } from "react";
import { applyTheme, readThemeMode } from "@/lib/theme";

/** Keeps system theme, stored choice, and the theme-color meta in sync. */
export function ThemeRuntime() {
  useEffect(() => {
    applyTheme(readThemeMode());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readThemeMode() === "system") applyTheme("system");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  return null;
}
