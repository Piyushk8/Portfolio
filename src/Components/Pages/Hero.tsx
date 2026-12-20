import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-scene" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="mb-7 flex items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-block size-2 bg-accent" aria-hidden="true" />
          Independent developer · Building for the next world
        </p>
        <h1 id="hero-title" className="hero-title">
          Piyush<br /><span>Kumar</span>
        </h1>
        <div className="mt-9 flex max-w-5xl flex-col gap-7">
          <p className="max-w-xl text-lg leading-relaxed text-ink-2 sm:text-xl">
            Full-stack developer turning ambitious ideas into useful, real-time products.
          </p>
          <div className="hero-actions">
            <Link href="#projects" className="inline-flex min-h-12 items-center gap-3 bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
              Explore projects <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
            <a href="https://www.linkedin.com/in/piyush-kumar-588098297/" target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-3 border border-rule px-5 py-3 text-sm text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus">
              Connect on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="mt-16 flex items-center justify-between border-t border-rule pt-4 text-sm text-muted-foreground">
          <span>Portfolio · 2026</span><span>Full-stack / Systems / Interface</span>
        </div>
      </div>
    </section>
  );
}
