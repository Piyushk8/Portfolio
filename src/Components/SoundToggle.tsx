"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import {
  initSoundPreference,
  isSoundEnabled,
  playSound,
  setSoundEnabled,
  subscribeSound,
} from "@/lib/sounds";

export function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, isSoundEnabled, () => true);

  const toggle = () => {
    initSoundPreference();
    const next = !isSoundEnabled();
    setSoundEnabled(next);
    if (next) playSound("clickSoft");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={on ? "Turn interface sound off" : "Turn interface sound on"}
      aria-pressed={on}
      className="theme-toggle"
    >
      {on ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
    </button>
  );
}
