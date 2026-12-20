import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-shell grid gap-10 md:grid-cols-[1fr_2fr] md:gap-20">
      <div>
        <p className="mb-4 font-mono text-xs text-muted-foreground">01 / PROFILE</p>
        <h2 className="font-display text-section uppercase">The person<br />behind the build</h2>
      </div>
      <div className="max-w-3xl">
        <p className="text-xl leading-relaxed text-ink-2">
          I’m Piyush Kumar, a full-stack developer who learns by building. I started with JavaScript and C++, then moved into complete web products: thoughtful interfaces, real-time features, and the systems that support them.
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          I enjoy experimenting with new technologies, refining my craft, and collaborating with others. Outside of code, I’m usually gaming, reading, or exploring something new.
        </p>
        <div className="mt-9 flex flex-wrap gap-6">
          <a href="/PiyushResume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-accent pb-2 text-sm text-accent hover:text-ink">
            View résumé <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <Link href="#projects" className="inline-flex items-center gap-2 border-b border-rule pb-2 text-sm text-ink-2 hover:text-accent">
            Browse selected work <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
