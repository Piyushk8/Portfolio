"use client";

import Image from "next/image";
import { ArrowUpRight, Image as ImageIcon, Play, X } from "lucide-react";
import { useEffect, useState } from "react";

interface ProjectPreviewProps {
  title: string;
  liveUrl?: string;
  videoUrl?: string;
}

export default function ProjectPreview({ title, liveUrl, videoUrl }: ProjectPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<"live" | "video" | "image">(videoUrl ? "video" : "live");
  const file = `/projects/${title.toLowerCase().replace(/[^a-z0-9]/g, "")}.png`;

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className="project-preview group"
        onClick={() => { setView(videoUrl ? "video" : "live"); setIsOpen(true); }}
        aria-label={`Review ${title}`}
      >
        <Image
          src={file}
          alt={`${title} application screenshot`}
          width={1200}
          height={675}
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
        <span className="project-preview-link">
          <Play size={15} fill="currentColor" aria-hidden="true" /> Review project
        </span>
      </button>

      {isOpen && (
        <div className="project-review-backdrop" role="presentation" onMouseDown={() => setIsOpen(false)}>
          <section
            className="project-review-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} project review`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <header className="project-review-header">
              <div>
                <h3 className="font-display text-lg uppercase">{title}</h3>
                <p className="text-sm text-muted-foreground">{view === "video" ? "Demo recording" : view === "live" ? "Live project preview" : "Project screenshot"}</p>
              </div>
              <div className="flex items-center gap-3">
                {liveUrl && <a className="project-action" href={liveUrl} target="_blank" rel="noreferrer">Open live app <ArrowUpRight size={14} aria-hidden="true" /></a>}
                <button type="button" className="theme-toggle" onClick={() => setIsOpen(false)} aria-label="Close project review"><X size={18} aria-hidden="true" /></button>
              </div>
            </header>
            <nav className="project-review-tabs" aria-label="Project review views">
              {liveUrl && <button type="button" className={view === "live" ? "is-active" : ""} onClick={() => setView("live")}>Live app</button>}
              {videoUrl && <button type="button" className={view === "video" ? "is-active" : ""} onClick={() => setView("video")}><Play size={14} aria-hidden="true" /> Demo video</button>}
              <button type="button" className={view === "image" ? "is-active" : ""} onClick={() => setView("image")}><ImageIcon size={14} aria-hidden="true" /> Screenshot</button>
            </nav>
            <div className="project-review-media">
              {view === "video" && videoUrl ? (
                <video src={videoUrl} controls playsInline preload="metadata" aria-label={`${title} demo video`} />
              ) : view === "live" && liveUrl ? (
                <iframe src={liveUrl} title={`${title} live preview`} loading="lazy" allow="fullscreen; clipboard-read; clipboard-write" />
              ) : (
                <Image src={file} alt={`${title} project screenshot`} width={1600} height={900} />
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
