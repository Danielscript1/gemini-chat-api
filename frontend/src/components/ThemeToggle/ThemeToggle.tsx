import { useState, useEffect } from "react";
import { IoSunny, IoMoon } from "react-icons/io5";
import { getTheme, setTheme, type Theme } from "@/utils/theme";
import type { ThemeToggleProps } from "./ThemeToggle.types";

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [currentTheme, setCurrentTheme] = useState<Theme>('light');

  useEffect(() => {
    setCurrentTheme(getTheme());
    
    const observer = new MutationObserver(() => {
      setCurrentTheme(getTheme());
    });
    
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class']
    });
    
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setCurrentTheme(newTheme);
  };

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleTheme();
      }}
      className={`flex items-center gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-[var(--color-background-tertiary)] text-[var(--color-text-primary)] ${className || ''}`}
      aria-label={`Alternar para tema ${currentTheme === 'light' ? 'escuro' : 'claro'}`}
    >
      {currentTheme === 'light' ? (
        <>
          <IoMoon className="w-5 h-5" />
          <span>Tema escuro</span>
        </>
      ) : (
        <>
          <IoSunny className="w-5 h-5" />
          <span>Tema claro</span>
        </>
      )}
    </button>
  );
}

