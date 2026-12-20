const groups = [
  { name: "Interface", items: "React · Next.js · TypeScript · Tailwind CSS" },
  { name: "Systems", items: "Node.js · Express · PostgreSQL · MongoDB · Docker" },
  { name: "Realtime", items: "WebRTC · Socket.io · Canvas · Live collaboration" },
  { name: "Tools", items: "Git · Linux · Figma · Framer Motion" },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-shell">
      <div className="section-heading">
        <div>
          <p className="mb-4 font-mono text-xs text-muted-foreground">02 / TOOLKIT</p>
          <h2 className="font-display text-section uppercase">Systems I work with</h2>
        </div>
        <span className="hidden font-mono text-xs text-muted-foreground sm:block">Selected technologies</span>
      </div>
      <div className="mt-8">
        {groups.map((group, index) => (
          <div key={group.name} className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[180px_1fr] sm:items-baseline">
            <span className="font-mono text-xs text-accent">0{index + 1} / {group.name}</span>
            <p className="text-lg text-ink-2">{group.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
