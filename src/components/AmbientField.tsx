import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useScrollVelocity } from "../scroll/SmoothScroll";

type Props = {
  /** 0–1 reveal progress from hero scrub. */
  reveal?: number;
};

/** Floating particles that surge with scroll velocity. */
export function AmbientField({ reveal = 0 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const velocity = useScrollVelocity();
  const revealRef = useRef(reveal);
  const velocityRef = useRef(velocity);
  revealRef.current = reveal;
  velocityRef.current = velocity;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Particle = {
      x: number;
      y: number;
      r: number;
      vx: number;
      vy: number;
      a: number;
      depth: number;
    };

    let particles: Particle[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.floor((w * h) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.35 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.04 - Math.random() * 0.28,
        a: 0.12 + Math.random() * 0.55,
        depth: 0.35 + Math.random() * 0.65,
      }));
    };

    const draw = () => {
      const revealAmt = revealRef.current;
      const speed = Math.min(velocityRef.current / 18, 2.8);
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        const boost = 0.35 + revealAmt * 0.7 + speed * p.depth;
        p.x += p.vx * boost;
        p.y += p.vy * boost - speed * 0.35 * p.depth;
        // Lateral swirl from scroll speed
        p.x += Math.sin((p.y + performance.now() * 0.0004) * 0.01) * speed * 0.4;

        if (p.y < -12) p.y = h + 12;
        if (p.y > h + 12) p.y = -12;
        if (p.x < -12) p.x = w + 12;
        if (p.x > w + 12) p.x = -12;

        const alpha = p.a * (0.12 + revealAmt * 0.55 + speed * 0.25);
        const radius = p.r * (0.65 + revealAmt * 0.45 + speed * 0.15);
        ctx.beginPath();
        ctx.fillStyle = `rgba(232, 214, 180, ${Math.min(alpha, 0.95)})`;
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas ref={canvasRef} className="ambient-field" aria-hidden="true" />
  );
}
