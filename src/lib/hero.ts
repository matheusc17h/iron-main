export const FRAME_COUNT = 169;

export const framePath = (n: number) =>
  `/frames/frame_${String(n).padStart(4, "0")}.jpg`;

// Scroll windows for each quote card; the text lives in src/lib/i18n.tsx.
export type Dialogue = {
  id: "d1" | "d2" | "d3";
  show: number;
  hide: number;
};

export const DIALOGUES: Dialogue[] = [
  { id: "d1", show: 0.1, hide: 0.3 },
  { id: "d2", show: 0.35, hide: 0.55 },
  { id: "d3", show: 0.6, hide: 0.8 },
];

export const HERO_TEXT_FADE_END = 0.08;
