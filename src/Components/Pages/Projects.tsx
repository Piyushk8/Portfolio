"use client";

import { ArrowUpRight, Github, Play } from "lucide-react";
import { useState } from "react";
import VideoPopup from "../videoPlayer";
import ProjectPreview from "../projectPreview";

interface Project {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  image?: string;
  demo?: string;
  live?: string;
  href: string;
}

const projects: Project[] = [
  {
    title: "Snaply",
    description: "A social media app for snappy connection",
    features: ["Real-time social feed with infinite scroll", "Cloud-based media storage and optimization", "Type-safe API calls with React Query", "Responsive design"],
    tech: ["TypeScript", "Next.js", "TanStack Query", "Cloudinary"],
    image: "/projects/snaply.png",
    live: "https://snaply-eight.vercel.app/",
    href: "https://github.com/Piyushk8/Snaply",
  },
  {
    title: "Just A Meet",
    description: "A video conferencing app for quick, secure meetings",
    features: ["Peer-to-peer video calls with WebRTC", "Real-time collaboration with canvas drawing", "Socket.io messaging", "Tiled participant layout"],
    tech: ["Next.js", "TypeScript", "WebRTC", "Canvas", "Socket.io"],
    image: "/projects/justameet.png",
    live: "https://jam-just-a-meet.vercel.app/",
    href: "https://github.com/Piyushk8/JAM---Just-A-Meet",
  },
  {
    title: "AI Agent",
    description: "An experimental project for task automation and reasoning",
    features: ["Multi-step reasoning with LangChain", "Google Gemini integration", "Context-aware task automation", "Next.js architecture"],
    tech: ["TypeScript", "Next.js", "Gemini", "LangChain"],
    live: "https://ai-agent-psi-two.vercel.app/",
    href: "https://github.com/Piyushk8/Ai-agent",
  },
  {
    title: "Chatties",
    description: "A scalable real-time chat app built with the PERN stack",
    features: ["PostgreSQL persistence", "Real-time messaging with Socket.io", "Optimistic updates with TanStack Query", "Cloud media sharing"],
    tech: ["TypeScript", "PostgreSQL", "React", "Express", "Socket.io", "TanStack Query"],
    image: "/projects/chatties.png",
    live: "https://chatties.vercel.app/",
    href: "https://github.com/Piyushk8/Chatties",
  },
  {
    title: "ChatterBox",
    description: "A real-time chat app built with the MERN stack",
    features: ["MongoDB persistence", "RTK Query state management", "Real-time notifications", "Cloudinary media sharing"],
    tech: ["JavaScript", "MongoDB", "React", "Node.js", "Socket.io", "Redux"],
    live: "https://chat-app-frontend-rose.vercel.app/",
    href: "https://github.com/Piyushk8/ChatApp-Frontend",
  },
  {
    title: "CloudSphere IDE",
    description: "A cloud IDE with isolated Docker environments for each user",
    features: ["Isolated Docker containers", "S3 file storage", "Terminal access via xterm.js", "Nginx reverse proxy"],
    tech: ["TypeScript", "Docker", "MongoDB", "React", "Node.js", "Socket.io"],
    image: "/projects/cloudsphereide.png",
    demo: "https://github.com/user-attachments/assets/1623032d-eb83-4148-9908-7762d6df4b2e",
    href: "https://github.com/Piyushk8/CloudSphere-backend",
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="section">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:gap-16">
        <div>
          <p className="section-label">03 / Selected projects</p>
          <h2 className="mt-4">
            Projects
            <br />
            that ship
          </h2>
          <p className="mt-4 text-[15px] text-ink-2">Real products. Real impact.</p>
          <p className="mt-2 text-sm tracking-[0.14em] text-muted" lang="ja">
            作ったもの
          </p>
        </div>

        <div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <article key={project.title} className="project-card min-w-0">
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                {project.image && (
                  <ProjectPreview title={project.title} image={project.image} liveUrl={project.live} videoUrl={project.demo} />
                )}

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl uppercase text-ink">{project.title}</h3>
                  <p className="mt-2 text-[15px] leading-snug text-ink-2">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.tech.map((tag) => (
                      <span key={tag} className="project-tag">{tag}</span>
                    ))}
                  </div>

                  <details className="mt-4 text-sm">
                    <summary className="cursor-pointer text-accent">Project details</summary>
                    <ul className="mt-3 space-y-2 text-ink-2">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </details>

                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <a href={project.href} target="_blank" rel="noreferrer" className="project-link">
                      <Github size={16} aria-hidden="true" /> Code
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="project-link project-link-primary">
                        Live app <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.demo && (
                      <button type="button" onClick={() => setActiveVideo(project.demo ?? null)} className="project-link">
                        <Play size={15} aria-hidden="true" /> Demo video
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {projects.length > 3 && (
            <button type="button" onClick={() => setShowAll((value) => !value)} className="project-link mt-6">
              {showAll ? "Show fewer projects" : "Show all projects"}
            </button>
          )}
        </div>
      </div>

      {activeVideo && <VideoPopup videoSrc={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  );
}
