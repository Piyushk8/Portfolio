"use client";

import { ArrowUpRight, Github, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import VideoPopup from "../videoPlayer";
import ProjectPreview from "../projectPreview";

interface Project {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  demo?: string;
  preview: boolean;
  live?: string;
  href: string;
}

const projects: Project[] = [
  {
    title: "Snaply",
    description: "A social media app for snappy connection",
    features: ["Real-time social feed with infinite scroll", "Cloud-based media storage and optimization", "Type-safe API calls with React Query", "Responsive design"],
    tech: ["TypeScript", "Next.js", "TanStack Query", "Cloudinary"],
    preview: true,
    live: "https://snaply-eight.vercel.app/",
    href: "https://github.com/Piyushk8/Snaply",
  },
  {
    title: "Just A Meet",
    description: "A video conferencing app for quick, secure meetings",
    features: ["Peer-to-peer video calls with WebRTC", "Real-time collaboration with canvas drawing", "Socket.io messaging", "Tiled participant layout"],
    tech: ["Next.js", "TypeScript", "WebRTC", "Canvas", "Socket.io"],
    preview: true,
    live: "https://jam-just-a-meet.vercel.app/",
    href: "https://github.com/Piyushk8/JAM---Just-A-Meet",
  },
  {
    title: "AI Agent",
    description: "An experimental project for task automation and reasoning",
    features: ["Multi-step reasoning with LangChain", "Google Gemini integration", "Context-aware task automation", "Next.js architecture"],
    tech: ["TypeScript", "Next.js", "Gemini", "LangChain"],
    preview: false,
    live: "https://ai-agent-psi-two.vercel.app/",
    href: "https://github.com/Piyushk8/Ai-agent",
  },
  {
    title: "Chatties",
    description: "A scalable real-time chat app built with the PERN stack",
    features: ["PostgreSQL persistence", "Real-time messaging with Socket.io", "Optimistic updates with TanStack Query", "Cloud media sharing"],
    tech: ["TypeScript", "PostgreSQL", "React", "Express", "Socket.io", "TanStack Query"],
    preview: true,
    live: "https://chatties.vercel.app/",
    href: "https://github.com/Piyushk8/Chatties",
  },
  {
    title: "ChatterBox",
    description: "A real-time chat app built with the MERN stack",
    features: ["MongoDB persistence", "RTK Query state management", "Real-time notifications", "Cloudinary media sharing"],
    tech: ["JavaScript", "MongoDB", "React", "Node.js", "Socket.io", "Redux"],
    preview: false,
    live: "https://chat-app-frontend-rose.vercel.app/",
    href: "https://github.com/Piyushk8/ChatApp-Frontend",
  },
  {
    title: "CloudSphere IDE",
    description: "A cloud IDE with isolated Docker environments for each user",
    features: ["Isolated Docker containers", "S3 file storage", "Terminal access via xterm.js", "Nginx reverse proxy"],
    tech: ["TypeScript", "Docker", "MongoDB", "React", "Node.js", "Socket.io"],
    demo: "https://github.com/user-attachments/assets/1623032d-eb83-4148-9908-7762d6df4b2e",
    preview: true,
    href: "https://github.com/Piyushk8/CloudSphere-backend",
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section className="section-shell" id="projects">
      <div className="section-heading mb-8">
        <div>
          <p className="mb-3 text-sm text-muted-foreground">03 / Selected work</p>
          <h2 className="font-display text-section uppercase">Projects</h2>
        </div>
        <span className="hidden text-sm text-muted-foreground sm:block">Systems, interfaces, experiments</span>
      </div>

      <div className="projects-grid">
        {visibleProjects.map((project, index) => (
          <article key={project.title} className="project-row min-w-0">
            <span className="mb-3 block text-sm text-accent">0{index + 1}</span>
            {project.preview ? (
              <ProjectPreview title={project.title} liveUrl={project.live} videoUrl={project.demo} />
            ) : (
              <div className="project-preview-art" aria-label={`${project.title} preview unavailable`}>
                <span>{project.title}</span>
              </div>
            )}

            <h3 className="mt-5 break-words font-display text-xl uppercase text-ink">{project.title}</h3>
            <p className="mt-2 min-h-12 text-base leading-snug text-muted-foreground">{project.description}</p>

            <div className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
              {project.tech.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>

            <details className="project-details mt-4">
              <summary>Project details</summary>
              <ul className="mt-3 space-y-2 text-sm text-ink-2">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </details>

            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={project.href} target="_blank" rel="noreferrer" className="project-action">
                <Github size={16} aria-hidden="true" /> Code <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              {project.live && (
                <Link href={project.live} target="_blank" rel="noreferrer" className="project-action project-action-primary">
                  Live app <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              )}
              {project.demo && (
                <button type="button" onClick={() => setActiveVideo(project.demo ?? null)} className="project-action">
                  <Play size={15} aria-hidden="true" /> Demo video
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {projects.length > 3 && (
        <button type="button" onClick={() => setShowAll((value) => !value)} className="project-action mt-6">
          {showAll ? "Show fewer projects" : "Show all projects"}
        </button>
      )}

      {activeVideo && <VideoPopup videoSrc={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  );
}
