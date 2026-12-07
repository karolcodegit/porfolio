/**
 * Scrub text phases (progress 0–1 of a local timeline window):
 * Reveal 0–20% · Reading 20–80% · Exit 80–100%
 * After reveal: opacity 1, blur 0, transform none — hold to read.
 */
export const REVEAL_END = 0.2;
export const READING_END = 0.8;

export const TEXT_HIDDEN = {
  opacity: 0,
  filter: "blur(4px)",
  scale: 1,
  y: 8,
} as const;

/** Fully readable — no blur, no transform drift. */
export const TEXT_CLEAR = {
  opacity: 1,
  filter: "blur(0px)",
  scale: 1,
  y: 0,
} as const;

/** Exit: opacity only — stay blur-free, no scale demo. */
export const TEXT_EXIT = {
  opacity: 0,
  filter: "blur(0px)",
  scale: 1,
  y: 0,
} as const;

/** Shared pin distances — long enough to read without hunting. */
export const PIN = {
  thoughtDesktopVh: 145,
  thoughtMobileVh: 125,
  thesisVh: 150,
  roomVh: 200,
  scrub: 0.65,
} as const;
