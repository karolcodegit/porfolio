import * as THREE from "three";

export const COLORS = {
  bg: "#0C111B",
  panel: "#111827",
  blue: "#1E3A5F",
  warm: "#D4A574",
  cyan: "#5EEAD4",
  cyanDeep: "#22D3EE",
  white: "#E8EEF7",
  fog: "#0C111B",
} as const;

/** Soft additive glow sprite (canvas texture, shared). */
let glowTex: THREE.CanvasTexture | null = null;

export function getGlowTexture() {
  if (glowTex) return glowTex;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(0.55, "rgba(255,255,255,0.12)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  glowTex = new THREE.CanvasTexture(canvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

export function fresnelMaterial(
  color: string,
  emissive = color,
  opacity = 0.35,
) {
  return new THREE.MeshPhysicalMaterial({
    color,
    emissive,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity,
    roughness: 0.22,
    metalness: 0.35,
    transmission: 0.35,
    thickness: 0.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}
