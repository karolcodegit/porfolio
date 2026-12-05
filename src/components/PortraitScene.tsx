import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useState } from "react";
import { SCENE } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AmbientField } from "./AmbientField";

type Props = {
  alt: string;
  /** Parent scroll progress through the hero (0–1). */
  reveal: MotionValue<number>;
};

/**
 * Photo-plane portrait with scroll-driven light reveal.
 * When SCENE.useGlb is true, mount an R3F canvas in `.portrait-glb-slot`.
 */
export function PortraitScene({ alt, reveal }: Props) {
  const reduced = useReducedMotion();
  const [particleIntensity, setParticleIntensity] = useState(0);

  useMotionValueEvent(reveal, "change", (v) => {
    const next = Math.round(v * 40) / 40;
    setParticleIntensity((prev) => (prev === next ? prev : next));
  });

  const brightness = useTransform(reveal, [0, 0.35, 1], [0.18, 0.55, 1]);
  const contrast = useTransform(reveal, [0, 1], [0.85, 1.05]);
  const scale = useTransform(reveal, [0, 1], [1.1, 1]);
  const y = useTransform(reveal, [0, 1], ["8%", "0%"]);
  const filter = useTransform(
    [brightness, contrast],
    ([b, c]) => `brightness(${b}) contrast(${c}) saturate(0.88)`,
  );
  const mask = useTransform(
    reveal,
    [0, 0.4, 1],
    [
      "radial-gradient(ellipse 40% 35% at 50% 40%, #000 0%, transparent 70%)",
      "radial-gradient(ellipse 70% 60% at 50% 42%, #000 20%, transparent 85%)",
      "radial-gradient(ellipse 120% 100% at 50% 45%, #000 40%, transparent 100%)",
    ],
  );
  const glowOpacity = useTransform(reveal, [0, 1], [0.08, 0.5]);

  if (reduced) {
    return (
      <div className="portrait-scene is-static">
        <PortraitMedia alt={alt} />
      </div>
    );
  }

  return (
    <div className="portrait-scene">
      <AmbientField intensity={particleIntensity} />
      <motion.div
        className="portrait-glow"
        style={{ opacity: glowOpacity }}
        aria-hidden="true"
      />
      <motion.div
        className="portrait-plane"
        style={{
          scale,
          y,
          filter,
          WebkitMaskImage: mask,
          maskImage: mask,
        }}
      >
        <PortraitMedia alt={alt} />
      </motion.div>
    </div>
  );
}

function PortraitMedia({ alt }: { alt: string }) {
  if (SCENE.useGlb) {
    return (
      <div
        className="portrait-glb-slot"
        data-glb-path={SCENE.glbPath}
        aria-label={alt}
        role="img"
      />
    );
  }

  return (
    <img
      src={SCENE.portraitSrc}
      alt={alt}
      width={1400}
      height={1750}
      decoding="async"
      fetchPriority="high"
    />
  );
}
