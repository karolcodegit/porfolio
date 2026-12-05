/**
 * Scrub text phases (progress 0–1 of a local timeline window):
 * Reveal 0–20% · Reading 20–80% · Exit 80–100%
 * Blur only during entrance; reading/exit stay at blur(0).
 */
/** Slightly shorter reveal, longer reading hold for pinned beats. */
export const REVEAL_END = 0.15;
export const READING_END = 0.85;

export const TEXT_HIDDEN = {
  opacity: 0,
  filter: "blur(12px)",
  scale: 0.94,
} as const;

export const TEXT_CLEAR = {
  opacity: 1,
  filter: "blur(0px)",
  scale: 1,
} as const;

/** Exit without blur — opacity / transform only. */
export const TEXT_EXIT = {
  opacity: 0,
  filter: "blur(0px)",
  scale: 1.02,
} as const;
