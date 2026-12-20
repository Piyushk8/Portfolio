"use client";

import Image from "next/image";
import { ArrowUpRight, Image as ImageIcon, Play, X } from "lucide-react";
import { useEffect, useState } from "react";

interface ProjectPreviewProps {
  title: string;
  image: string;
  liveUrl?: string;
  videoUrl?: string;
}

export default function ProjectPreview({ title, image, liveUrl, videoUrl }: ProjectPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<"live" | "video" | "image">(videoUrl ? "video" : "live");

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const open = () => {
    setView(videoUrl ? "video" : liveUrl ? "live" : "image");
    setIsOpen(true);
  };

  return (
    <>
      <button type="button" className="project-media" onClick={open} aria-label={`Preview ${title}`}>
        <Image src={image} alt={`${title} application screenshot`} width={1200} height={675} sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <span className="project-media-cta">
          <Play size={15} aria-hidden="true" /> Preview
        </span>
      </button>

      {isOpen && (
        <div className="review-backdrop" role="presentation" onMouseDown={() => setIsOpen(false)}>
          <section
            className="review-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${title} preview`}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-4 border-b border-rule px-5 py-4">
              <div>
                <h3 className="font-display text-2xl uppercase">{title}</h3>
                <p className="text-sm text-muted">
                  {view === "video" ? "Demo recording" : view === "live" ? "Live project preview" : "Project screenshot"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {liveUrl && (
                  <a className="project-link" href={liveUrl} target="_blank" rel="noreferrer">
                    Open live app <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                <button type="button" className="icon-btn" onClick={() => setIsOpen(false)} aria-label="Close preview">
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </header>

            <nav className="flex flex-wrap gap-2 border-b border-rule px-5 py-3" aria-label="Preview views">
              {liveUrl && (
                <button type="button" className={`project-link ${view === "live" ? "project-link-primary" : ""}`} onClick={() => setView("live")}>
                  Live app
                </button>
              )}
              {videoUrl && (
                <button type="button" className={`project-link ${view === "video" ? "project-link-primary" : ""}`} onClick={() => setView("video")}>
                  <Play size={14} aria-hidden="true" /> Demo video
                </button>
              )}
              <button type="button" className={`project-link ${view === "image" ? "project-link-primary" : ""}`} onClick={() => setView("image")}>
                <ImageIcon size={14} aria-hidden="true" /> Screenshot
              </button>
            </nav>

            <div className="review-media">
              {view === "video" && videoUrl ? (
                <video src={videoUrl} controls playsInline preload="metadata" aria-label={`${title} demo video`} />
              ) : view === "live" && liveUrl ? (
                <iframe src={liveUrl} title={`${title} live preview`} loading="lazy" allow="fullscreen; clipboard-read; clipboard-write" />
              ) : (
                <Image src={image} alt={`${title} project screenshot`} width={1600} height={900} />
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
