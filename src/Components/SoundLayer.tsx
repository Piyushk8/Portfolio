"use client";

import { useEffect } from "react";
import { initSoundPreference, playSound, preloadSounds } from "@/lib/sounds";

// One delegated layer for the two sounds that belong to the page rather than a
// single control: the chapter transition when a new section arrives, and the
// tactile click on buttons and links.
export function SoundLayer() {
  useEffect(() => {
    initSoundPreference();
    preloadSounds();

    // Section transition: fire once per section, never while scrolling inside one.
    const seen = new Set<string>();
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (seen.has(id)) return;
          seen.add(id);
          // The hero is already on screen at load: no sound before interaction.
          if (id !== "hero") playSound("section");
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    // Clicks: primary actions get the firmer tick, everything else the soft one.
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const control = target?.closest<HTMLElement>("a, button");
      if (!control) return;
      if (control.dataset.sound === "none") return;
      // Nav links carry their own confirmation sound.
      if (control.classList.contains("nav-link")) return;
      const isPrimary =
        control.classList.contains("btn-primary") ||
        control.classList.contains("project-link-primary");
      playSound(isPrimary ? "click" : "clickSoft");
    };
    document.addEventListener("click", onClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
