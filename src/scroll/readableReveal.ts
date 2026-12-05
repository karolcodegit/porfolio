/**
 * Scrub text phases (progress 0–1 of a local timeline window):
 * Reveal 0–15% · Reading 15–85% · Exit 85–100%
 * Light entrance only; reading/exit stay at blur(0).
 */
export const REVEAL_END = 0.15;
export const READING_END = 0.85;

export const TEXT_HIDDEN = {
  opacity: 0,
  filter: "blur(6px)",
  scale: 0.97,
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
  scale: 1.01,
} as const;
