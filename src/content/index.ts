import { en } from "./en";
import { pl } from "./pl";
import type { Content, Locale } from "./types";

export type {
  Content,
  Locale,
  Thought,
  Room,
  RoomScene,
  RoomSceneKind,
  NowNote,
} from "./types";
export { en, pl };

export function getContent(locale: Locale): Content {
  return locale === "en" ? en : pl;
}

/**
 * Hero portrait / avatar config.
 * - useGlb: mount the R3F avatar canvas in the portrait slot
 * - glbReady: flip true when /public/models/karol.glb exists (real head mesh)
 * Until then the avatar is a premium textured plane of portraitSrc (Karol’s photo).
 */
export const SCENE = {
  useGlb: true,
  glbReady: false,
  glbPath: "/models/karol.glb",
  portraitSrc: "/karol-portrait-hoodie.png",
} as const;
