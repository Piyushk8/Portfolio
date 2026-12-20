import Image from "next/image";

const roles = [
  {
    period: "2026 - Present",
    title: "Founding Engineer",
    org: "Pixelwand",
    detail: "Building the next-gen CRM platform.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="section-label">04 / Experience</p>
          <h2 className="mt-4">
            The journey
            <br />
            so far
          </h2>
        </div>

        <ol className="timeline">
          {roles.map((role) => (
            <li key={role.title} className="timeline-item">
              <p className="num text-sm text-muted">{role.period}</p>
              <h3 className="mt-2 text-xl text-ink">
                {role.title} <span className="text-accent">·</span> {role.org}
              </h3>
              <p className="mt-2 max-w-[34rem] text-[15px] leading-relaxed text-ink-2">{role.detail}</p>
            </li>
          ))}
        </ol>

        <figure className="relative overflow-hidden rounded-[14px] border border-rule">
          <Image
            src="/anime-city-night.jpg"
            alt="Night street lit by neon signs"
            width={3000}
            height={2000}
            sizes="(max-width: 1024px) 100vw, 30vw"
            className="aspect-[4/5] w-full object-cover object-center"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06070a] to-transparent px-6 pb-6 pt-24">
            <p className="font-display text-3xl leading-tight text-[#f0eeea]">
              A better system.
              <br />
              A deeper story.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
