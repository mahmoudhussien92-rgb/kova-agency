import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-12 h-12 rounded-lg bg-accent/10 hover:bg-accent/20 transition-all duration-300 flex items-center justify-center group"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 text-accent rotate-0 transition-all duration-500 group-hover:rotate-90" />
      ) : (
        <Moon className="w-5 h-5 text-accent rotate-0 transition-all duration-500 group-hover:rotate-90" />
      )}
    </button>
  );
}
