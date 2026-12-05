"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Soft following presence — Framer Motion springs + pointer attention.
 */
export function Presence() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 80, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 80, damping: 22, mass: 0.4 });

  useEffect(() => {
    if (reduced) return;
    x.set(window.innerWidth * 0.7 - 90);
    y.set(window.innerHeight * 0.35 - 90);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX - 90);
      y.set(event.clientY - 90);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, x, y]);

  if (reduced) return null;

  return (
    <motion.div
      className="presence-orb"
      aria-hidden="true"
      style={{ x: sx, y: sy }}
    />
  );
}
