"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-12 h-12 border-2 border-white bg-white" />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="w-12 h-12 border-2 border-white bg-[#ffc900] flex items-center justify-center shadow-[4px_4px_0_0_#ffffff] hover:shadow-[6px_6px_0_0_#ffffff] active:translate-x-0.5 active:translate-y-0.5 transition-all"
      aria-label="Toggle Theme"
    >
      {theme === "dark" ? (
        <Sun className="w-6 h-6 text-black stroke-[3px]" />
      ) : (
        <Moon className="w-6 h-6 text-black stroke-[3px]" />
      )}
    </button>
  );
}
