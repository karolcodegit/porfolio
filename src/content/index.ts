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
  CeeaEcosystemBeat,
  CeeaEcosystemContent,
} from "./types";
export { en, pl };
export {
  ceeaEcosystemEn,
  ceeaEcosystemPl,
  getCeeaEcosystemContent,
} from "./ceea-ecosystem";


export function getContent(locale: Locale): Content {
  return locale === "en" ? en : pl;
}

/**
 * Hero portrait slot — photo now; R3F/GLB later.
 * Replacement point: set useGlb + glbReady when `/models/karol-head.glb` exists.
 * Do not invent a mesh; keep PortraitScene photo path until then.
 */
export const SCENE = {
  /** Mount R3F canvas only when intentionally enabled + asset ready. */
  useGlb: false,
  glbReady: false,
  glbPath: "/models/karol-head.glb",
  portraitSrc: "/karol-portrait-hoodie-soft.png",
} as const;
