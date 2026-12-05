import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * AI-inspired soft presence — a quiet glow that follows attention.
 * Disabled under prefers-reduced-motion.
 */
export function Presence() {
  const reduced = useReducedMotion();
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const orb = orbRef.current;
    if (!orb) return;

    let x = window.innerWidth * 0.7;
    let y = window.innerHeight * 0.35;
    let tx = x;
    let ty = y;
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      orb.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  if (reduced) return null;

  return <div className="presence-orb" ref={orbRef} aria-hidden="true" />;
}
