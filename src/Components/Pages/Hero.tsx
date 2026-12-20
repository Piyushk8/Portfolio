import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-art" aria-hidden="true" />

      <div className="hero-copy">
        <p className="hero-rule mb-6" lang="ja">
          こんにちは
        </p>

        <h1 id="hero-title" className="hero-name">
          Piyush
          <span>Kumar</span>
        </h1>

        <p className="mt-6 text-lg font-medium text-[var(--hero-muted)] sm:text-xl">
          Engineer · Builder · Cinephile
        </p>

        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-[var(--hero-muted)]">
          Building scalable systems, exploring ideas, and breaking limits — one commit at a time.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="#projects" className="btn-primary">
            Explore projects <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a
            href="https://github.com/Piyushk8"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            GitHub
          </a>
        </div>

        <div className="mt-16 flex items-center gap-3 text-sm text-[var(--hero-muted)]">
          <ArrowDown size={16} aria-hidden="true" />
          Scroll
        </div>
      </div>

      <p
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 text-sm tracking-[0.4em] text-[var(--hero-muted)] lg:block"
        style={{ writingMode: "vertical-rl" }}
        lang="ja"
        aria-hidden="true"
      >
        もっと作る
      </p>
    </section>
  );
}
