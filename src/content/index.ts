import { en } from "./en";
import { pl } from "./pl";
import type { Content, Locale } from "./types";

export type { Content, Locale, Project } from "./types";
export { en, pl };

export function getContent(locale: Locale): Content {
  return locale === "en" ? en : pl;
}

/** Ready for later GLB swap on the portrait plane */
export const SCENE = {
  useGlb: false,
  glbPath: "/models/karol.glb",
  portraitSrc: "/karol-portrait.png",
} as const;
