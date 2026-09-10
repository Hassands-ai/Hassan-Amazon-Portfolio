"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;

    setDark(nextDark);

    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("portfolio-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("portfolio-theme", "light");
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light Mode" : "Dark Mode"}
      className="
        group
        relative
        flex
        h-10
        w-10
        items-center
        justify-center
        overflow-hidden
        rounded-xl
        border
        border-slate-200
        bg-white
        text-slate-700
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-0.5
        hover:border-blue-300
        hover:bg-blue-50
        dark:border-white/10
        dark:bg-white/[0.05]
        dark:text-slate-200
        dark:hover:border-blue-400/30
        dark:hover:bg-blue-500/10
      "
    >
      <span
        className={`absolute transition-all duration-300 ${
          dark
            ? "translate-y-0 rotate-0 scale-100 opacity-100"
            : "-translate-y-4 rotate-90 scale-75 opacity-0"
        }`}
      >
        <Sun size={17} />
      </span>

      <span
        className={`absolute transition-all duration-300 ${
          dark
            ? "translate-y-4 -rotate-90 scale-75 opacity-0"
            : "translate-y-0 rotate-0 scale-100 opacity-100"
        }`}
      >
        <Moon size={17} />
      </span>
    </button>
  );
}