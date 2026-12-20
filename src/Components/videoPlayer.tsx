import { useEffect } from "react";
import { X } from "lucide-react";

export default function VideoPopup({ videoSrc, onClose }: {
  videoSrc: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className="review-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="relative w-full max-w-3xl" onMouseDown={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo video"
          className="icon-btn absolute -top-12 right-0"
        >
          <X size={18} aria-hidden="true" />
        </button>
        <video controls autoPlay className="w-full rounded-[14px] border border-rule-strong" src={videoSrc} />
      </div>
    </div>
  );
}
