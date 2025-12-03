"use client";
import { useTheme } from "@/context/ThemeContext";

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();

  return (
    <button
      aria-label="toggle theme"
      onClick={toggle}
      className="btn rounded border"
    >
      {theme === "light" ? "Light" : "Dark"}
    </button>
  );
};
