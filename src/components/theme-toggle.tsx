"use client";

import { useEffect, useState } from "react";
import type { ThemeMode } from "@/lib/types";

const STORAGE_KEY = "stresswatch-theme";

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    const initial = stored ?? "dark";
    document.documentElement.classList.toggle("light", initial === "light");
    setMode(initial);
  }, []);

  const toggle = () => {
    const next: ThemeMode = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.classList.toggle("light", next === "light");
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  return (
    <button
      onClick={toggle}
      className="rounded-xl border border-blue-500/50 bg-blue-600/20 px-4 py-2 text-sm font-medium transition hover:bg-blue-500/30"
      aria-label="Toggle theme"
    >
      {mode === "dark" ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
