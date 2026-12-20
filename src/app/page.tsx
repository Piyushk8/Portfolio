// page.tsx
import Hero from "@/Components/Pages/Hero";
import NavBar from "@/Components/NavBar";
import Projects from "@/Components/Pages/Projects";
import About from "@/Components/Pages/About";
import Skills from "@/Components/Pages/Skills";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <div className="relative z-10">
        <NavBar />

        <main>
          {/* Hero Section - Full viewport height */}
          <section id="hero">
            <Hero />
          </section>

          {/* Other sections with solid background */}
          <section className="scroll-mt-24 border-t border-rule">
            <About />
          </section>

          <section className="scroll-mt-24 border-t border-rule">
            <Skills />
          </section>

          <section className="scroll-mt-24 border-t border-rule">
            <Projects />
          </section>
        </main>
        <footer className="site-footer px-6 py-10 md:px-16">
          <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center">
            <span className="font-display text-xl uppercase text-ink">Piyush Kumar</span>
            <span>Built with curiosity · 2026</span>
            <a href="https://www.linkedin.com/in/piyush-kumar-588098297/" target="_blank" rel="noreferrer" className="text-accent hover:text-ink">Connect on LinkedIn ↗</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
