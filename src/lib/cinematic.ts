export const CINE_FRAME_COUNT = 169;

export const cineFramePath = (n: number) =>
  `/frames2/frame_${String(n).padStart(4, "0")}.jpg`;

// Scroll windows for each beat card; the text lives in src/lib/i18n.tsx.
export type Beat = {
  id: "b1" | "b2" | "b3";
  show: number;
  hide: number;
};

export const BEATS: Beat[] = [
  { id: "b1", show: 0.1, hide: 0.3 },
  { id: "b2", show: 0.35, hide: 0.55 },
  { id: "b3", show: 0.6, hide: 0.8 },
];

export const CINE_INTRO_FADE_END = 0.08;
