"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { playSound } from "@/lib/sounds";

const links = [
  { href: "/#hero", label: "Home", id: "hero" },
  { href: "/#about", label: "About", id: "about" },
  { href: "/#tech", label: "Tech", id: "tech" },
  { href: "/#projects", label: "Projects", id: "projects" },
  { href: "/#experience", label: "Experience", id: "experience" },
];

export default function NavBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const solid = scrolled || !isHome;

  return (
    <nav aria-label="Main navigation" className={`site-nav${solid ? " is-scrolled" : ""}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-16">
        <Link
          href="/#hero"
          className="font-display text-[26px] leading-none tracking-wide text-[var(--nav-ink)]"
          aria-label="Piyush Kumar, home"
        >
          P<span className="text-accent">/</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={isHome && active === link.id ? "true" : undefined}
              onClick={() => playSound("nav")}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/blog"
            className="nav-link"
            aria-current={pathname === "/blog" ? "true" : undefined}
            onClick={() => playSound("nav")}
          >
            Blog
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <SoundToggle />
          <ThemeToggle />
          <a href="mailto:piyush0808k@gmail.com" className="nav-cta">
            Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </nav>
  );
}
