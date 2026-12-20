import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <p className="section-label">About me</p>
          <h2 className="mt-4">
            The person
            <br />
            behind the <span className="text-accent">code</span>
          </h2>
        </div>

        <div className="max-w-[36rem]">
          <p className="text-xl leading-relaxed text-ink-2">
            I&apos;m Piyush Kumar, a full-stack developer who loves turning complex problems into
            elegant solutions. From shipping scalable products to exploring the depths of anime,
            cinema and technology, I&apos;m always chasing better systems, better experiences, and a
            deeper understanding of how things work.
          </p>
          <a
            href="/PiyushResume.pdf"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 border-b border-accent pb-1 text-[15px] font-semibold text-accent transition-colors hover:text-ink"
          >
            View resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <figure className="relative overflow-hidden rounded-[14px] border border-rule">
          <Image
            src="/anime-city-night.jpg"
            alt="Neon-lit night street in the rain"
            width={3000}
            height={2000}
            sizes="(max-width: 1024px) 100vw, 30vw"
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06070a] to-transparent px-4 pb-4 pt-16 text-xs tracking-[0.16em] text-[#f0eeea]">
            DREAM. BUILD. REPEAT.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
