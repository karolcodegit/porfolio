/**
 * Scrub text phases (progress 0–1 of a local timeline window):
 * Reveal ~15% · Reading ~75% · Exit ~10%
 * Bias toward reading hold — Apple keynote pacing, not a motion reel.
 * After reveal: opacity 1, blur 0, transform none.
 */
export const REVEAL_END = 0.15;
export const READING_END = 0.9;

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

/** Exit: opacity only — delayed by long reading hold above. */
export const TEXT_EXIT = {
  opacity: 0,
  filter: "blur(0px)",
  scale: 1,
  y: 0,
} as const;

/**
 * Pin distances — substantial enough that a fast trackpad flick
 * still leaves content on screen long enough to read twice.
 */
export const PIN = {
  thoughtDesktopVh: 230,
  thoughtMobileVh: 200,
  thesisVh: 240,
  /** Legacy whole-room pin (unused by multi-scene rooms). */
  roomVh: 380,
  /** One narrative beat per project scene — long reading hold. */
  roomSceneVh: 190,
  /** Higher scrub = slower catch-up / calmer transitions. */
  scrub: 1.15,
} as const;
