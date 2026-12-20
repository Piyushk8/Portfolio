import Image from "next/image";
import { ArrowUpRight, Code2, Film, Compass } from "lucide-react";

const facets = [
  { Icon: Code2, title: "Engineer", detail: "Build & scale" },
  { Icon: Film, title: "Cinephile", detail: "Watch & analyse" },
  { Icon: Compass, title: "Dreamer", detail: "Explore & create" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.5fr)_minmax(0,0.8fr)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <figure className="relative overflow-hidden rounded-[14px] border border-rule">
            <Image
              src="/anime-city-night.jpg"
              alt="Neon-lit night street in the rain"
              width={3000}
              height={2000}
              sizes="(max-width: 1024px) 100vw, 30vw"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          <div>
            <p className="section-label">01 / About</p>
            <h2 className="mt-4">
              The person
              <br />
              behind the <span className="text-accent">code</span>
            </h2>
          </div>
        </div>

        <div className="max-w-[36rem]">
          <p className="text-xl leading-relaxed text-ink-2">
            I&apos;m Piyush Kumar, a full-stack developer who loves turning complex problems into
            elegant solutions. From shipping scalable products at Pixelwand to exploring the depths
            of anime, cinema and technology, I&apos;m always chasing better systems, better
            experiences, and a deeper understanding of how things work.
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

        <ul className="flex flex-col gap-6">
          {facets.map(({ Icon, title, detail }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-rule text-accent">
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{title}</span>
                <span className="block text-sm text-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
