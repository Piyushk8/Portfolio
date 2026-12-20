"use client";

// PIYUSH.K — SONIC SYSTEM 01
// Central sound manager. Four recorded assets in /public/sounds, played through
// one small pool with per-sound volume, a saved on/off preference, and graceful
// failure when audio is unavailable. Nothing plays before user interaction.

export type SoundName = "toggle" | "nav" | "section" | "click" | "clickSoft";

const SOURCES: Record<SoundName, string> = {
  toggle: "/sounds/theme-awakening.mp3",
  nav: "/sounds/navigation.mp3",
  section: "/sounds/section-transition.mp3",
  click: "/sounds/button-click.mp3",
  clickSoft: "/sounds/button-click.mp3",
};

// Relative design levels. The theme toggle is the signature sound and the
// loudest thing on the page; hover stays silent.
const LEVEL: Record<SoundName, number> = {
  toggle: 0.14,
  nav: 0.14,
  section: 0.1,
  click: 0.16,
  clickSoft: 0.09,
};

const STORAGE_KEY = "piyush-portfolio-sound";
const MAX_VOICES = 3;

interface Voice {
  audio: HTMLAudioElement;
  until: number;
}

const pool: Voice[] = [];
const elements = new Map<string, HTMLAudioElement>();
let enabled = true;
let prefLoaded = false;
const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((fn) => fn());
}

/** Subscribe to preference changes, for useSyncExternalStore. */
export function subscribeSound(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Read the saved preference once, on the client. */
export function initSoundPreference(): void {
  if (prefLoaded || typeof window === "undefined") return;
  prefLoaded = true;
  try {
    if (localStorage.getItem(STORAGE_KEY) === "off") enabled = false;
  } catch {
    // Storage blocked: keep the default.
  }
}

export function isSoundEnabled(): boolean {
  return enabled;
}

export function setSoundEnabled(next: boolean): void {
  enabled = next;
  prefLoaded = true;
  try {
    localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Storage blocked: the toggle still works for this session.
  }
  notify();
}

function getElement(src: string): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  let el = elements.get(src);
  if (!el) {
    el = new Audio(src);
    el.preload = "auto";
    elements.set(src, el);
  }
  return el;
}

/** Warm the files after the page is idle, so the first click is not delayed. */
export function preloadSounds(): void {
  if (typeof window === "undefined") return;
  const run = () => {
    Object.values(SOURCES).forEach((src) => {
      const el = getElement(src);
      if (el) el.load();
    });
  };
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  if (idle) idle(run);
  else window.setTimeout(run, 1200);
}

/** Play one interface sound. Silent when muted, blocked, or the pool is full. */
export function playSound(name: SoundName): void {
  initSoundPreference();
  if (!enabled || typeof window === "undefined") return;

  const now = performance.now();
  for (let i = pool.length - 1; i >= 0; i -= 1) {
    if (pool[i].until <= now) pool.splice(i, 1);
  }
  if (pool.length >= MAX_VOICES) return;

  const src = SOURCES[name];
  const base = getElement(src);
  if (!base) return;

  // Clone so a retrigger never cuts the previous voice.
  const audio = base.cloneNode(true) as HTMLAudioElement;
  audio.volume = LEVEL[name];
  audio.currentTime = 0;

  const voice: Voice = { audio, until: now + 2000 };
  pool.push(voice);

  const release = () => {
    const index = pool.indexOf(voice);
    if (index >= 0) pool.splice(index, 1);
  };
  audio.addEventListener("ended", release, { once: true });
  audio.addEventListener("error", release, { once: true });

  try {
    const played = audio.play();
    if (played) played.catch(release);
  } catch {
    release();
  }
}
