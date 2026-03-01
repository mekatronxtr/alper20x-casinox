"use client";

import { useState } from "react";

type Theme = "neon" | "midnight";

function MoonIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className}
    >
      <path
        d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "neon";
    const t = (localStorage.getItem("theme") as Theme | null) ?? "neon";
    document.documentElement.dataset.theme = t;
    return t;
  });

  function toggle() {
    const next: Theme = theme === "neon" ? "midnight" : "neon";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.dataset.theme = next;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-xs font-semibold text-white/80 hover:border-white/20 hover:text-white"
      aria-label="Toggle theme"
    >
      <MoonIcon className="h-4 w-4" />
      {theme === "neon" ? "Neon" : "Midnight"}
    </button>
  );
}
