import { en } from "./en";
import { pl } from "./pl";
import type { Content, Locale } from "./types";

export type {
  Content,
  Locale,
  Thought,
  Quote,
  Memory,
} from "./types";
export { en, pl };

export function getContent(locale: Locale): Content {
  return locale === "en" ? en : pl;
}

/**
 * Portrait plane config.
 * When a GLB is ready: set useGlb = true and mount the R3F canvas
 * in PortraitScene instead of the photo plane.
 */
export const SCENE = {
  useGlb: false,
  glbPath: "/models/karol.glb",
  portraitSrc: "/karol-portrait.png",
} as const;
