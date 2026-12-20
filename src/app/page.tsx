import Hero from "@/Components/Pages/Hero";
import NavBar from "@/Components/NavBar";
import { SoundLayer } from "@/Components/SoundLayer";
import About from "@/Components/Pages/About";
import Skills from "@/Components/Pages/Skills";
import Projects from "@/Components/Pages/Projects";
import Experience from "@/Components/Pages/Experience";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <NavBar />
      <SoundLayer />

      <main>
        <Hero />

        <div className="border-t border-rule">
          <About />
        </div>

        <div className="border-t border-rule">
          <Skills />
        </div>

        <div className="border-t border-rule">
          <Projects />
        </div>

        <div className="border-t border-rule">
          <Experience />
        </div>
      </main>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-16">
          <div className="flex items-center gap-4">
            <span className="font-display text-[26px] leading-none text-ink">
              P<span className="text-accent">/</span>
            </span>
            <div>
              <p className="font-medium text-ink">Piyush Kumar</p>
              <p className="text-sm text-muted">Engineer · Builder · Cinephile</p>
            </div>
          </div>

          <p className="text-sm text-muted">Let&apos;s build something great together.</p>

          <div className="flex items-center gap-2">
            <a href="https://github.com/Piyushk8" target="_blank" rel="noreferrer" aria-label="GitHub" className="icon-btn">
              <Github size={17} aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/piyush-kumar-588098297/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="icon-btn">
              <Linkedin size={17} aria-hidden="true" />
            </a>
            <a href="mailto:piyush0808k@gmail.com" aria-label="Email" className="icon-btn">
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
