// Shared data model for the Ustad AI Studio dashboard and the Episode composition.
// Stored as episode/<id>/episode.json in the project root. All file paths are
// relative to the project root (the "USTAD AI" folder).

export type ShotType = "video" | "still" | "clip";
export type AudioMode = "keep" | "low" | "mute";

export type MediaFile = {
  file: string; // project-relative path
  note?: string;
  addedAt?: string;
};

export type Take = MediaFile & {
  duration?: number; // seconds
  width?: number;
  height?: number;
  audio?: AudioMode;
};

export type QcItem = { label: string; done: boolean };

export type Shot = {
  id: string;
  title: string;
  type: ShotType;
  /** On-screen caption for this shot. */
  screenText: string;
  highlight?: boolean;
  imagePrompt: string;
  motionPrompt: string;
  refs: string[];
  qc: QcItem[];
  images: MediaFile[];
  selectedImage?: string;
  takes: Take[];
  selectedTake?: string;
  /** Seconds into the selected take (video) where the cut starts and ends. */
  trimIn: number;
  trimOut: number;
  /** Duration in seconds for still shots. */
  stillSec?: number;
  stillZoom?: "in" | "out";
  /** Aspect for image generation in Flow (default 9:16; character sheets use 16:9). */
  aspect?: "9:16" | "16:9";
  /** Asset name to give the generated image in Flow (character sheets). */
  flowName?: string;
  notes?: string;
  // ---- script (naskah) ----
  /** Scene description: who, where, action, expression, framing. */
  visual?: string;
  /** Narration ("NARASI: ...") or dialog lines ("NAMA: \"...\""). */
  voice?: string;
  sfx?: string;
  /** Planned duration in the final cut, seconds. */
  targetSec?: number;
};

export type Ending = {
  enabled: boolean;
  ayatAr: string;
  ayatId: string;
  surah: string;
  ctaTitle: string;
  ctaHighlight: string;
  ctaSub: string;
  button: string;
  store: string;
  ayatSec: number;
  endSec: number;
};

export type Episode = {
  id: string;
  title: string;
  createdAt: string;
  brief: {
    question: string;
    pattern: string;
    message: string;
    cta: string;
    character: string;
    format: string;
    synopsis: string;
    /** First 0-3 s: visual, on-screen text, sound. */
    hook?: string;
    /** Dalil references (must be checked by an ustadz). */
    references?: string;
  };
  /** Slot in the content calendar. */
  schedule?: { day: number; date: string };
  status?: "ide" | "produksi" | "siap" | "tayang";
  /** Ustad AI's answer shown on the phone-screen shot. */
  appAnswer?: string;
  shots: Shot[];
  ending: Ending;
  music?: { file: string; volume: number };
  lastRender?: { file: string; at: string };
  /** Incremented by the server on every write (optimistic concurrency). */
  rev?: number;
};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const BOT_PROMPT_LIMIT = 2500;

export const shotSeconds = (s: Shot): number => {
  if (s.type === "still") return s.stillSec ?? 3;
  return Math.max(0, s.trimOut - s.trimIn);
};

/** A shot is usable in the edit when it has its media picked. */
export const shotReady = (s: Shot): boolean =>
  s.type === "still" ? !!s.selectedImage : !!s.selectedTake && shotSeconds(s) > 0;

export const episodeSeconds = (ep: Episode): number =>
  ep.shots.filter(shotReady).reduce((a, s) => a + shotSeconds(s), 0) +
  (ep.ending.enabled ? ep.ending.ayatSec + ep.ending.endSec : 0);

export const episodeFrames = (ep: Episode): number =>
  Math.max(1, Math.round(episodeSeconds(ep) * FPS));
