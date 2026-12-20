import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Toolkit" },
];

export default function NavBar() {
  return (
    <nav aria-label="Main navigation" className="site-nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-16">
        <Link href="#hero" className="font-display text-xl uppercase tracking-wide text-ink">
          P<span className="signal">/</span>K
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="text-sm text-ink-2 transition-colors hover:text-accent">
              {label}
            </Link>
          ))}
          <ThemeToggle />
          <a href="https://www.linkedin.com/in/piyush-kumar-588098297/" target="_blank" rel="noreferrer" className="border border-accent px-3 py-2 text-xs text-accent transition-colors hover:bg-accent hover:text-accent-ink">
            Connect
          </a>
        </div>
      </div>
    </nav>
  );
}
