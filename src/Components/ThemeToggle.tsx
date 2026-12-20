"use client";

import { useEffect, useRef } from "react";
import { MoonStar, Sun } from "lucide-react";
import { playSound } from "@/lib/sounds";

export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let destroy: (() => void) | undefined;
    void import("@/lib/symbiote").then(({ symbiote }) => {
      if (!buttonRef.current) return;
      const theme = symbiote(buttonRef.current, {
        darkClass: "dark",
        storageKey: "piyush-portfolio-theme",
      });
      destroy = theme.destroy;
    });
    return () => destroy?.();
  }, []);

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label="Toggle color theme"
      aria-pressed="false"
      className="theme-toggle"
      onClick={() => playSound("toggle")}
    >
      <Sun className="theme-icon-light" size={17} aria-hidden="true" />
      <MoonStar className="theme-icon-dark" size={17} aria-hidden="true" />
    </button>
  );
}
