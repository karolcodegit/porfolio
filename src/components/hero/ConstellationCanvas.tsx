'use client';

import { useEffect, useRef, type MutableRefObject } from "react";
import { SCENE } from "../../content";
import { useScrollVelocity } from "../../scroll/SmoothScroll";

type Echo = { number: string; title: string };

type CardTarget = {
  x: number;
  y: number;
  w: number;
  h: number;
};

type Particle = {
  ox: number;
  oy: number;
  tx: number;
  ty: number;
  r: number;
  a: number;
  phase: number;
  card: number;
};

type Props = {
  /** Hero sequence progress 0–1. */
  progressRef: MutableRefObject<number>;
  projects: Echo[];
  /** Fired when cards should be HTML-visible (0–1). */
  onCardProgress?: (amount: number) => void;
  enabled?: boolean;
};

/**
 * GPU-ish canvas constellation: portrait sample → star field → project card targets.
 * Driven by an external progress ref (ScrollTrigger) for 60fps scrubbing.
 */
export function ConstellationCanvas({
  progressRef,
  projects,
  onCardProgress,
  enabled = true,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const velocity = useScrollVelocity();
  const velocityRef = useRef(velocity);
  velocityRef.current = velocity;
  const onCardProgressRef = useRef(onCardProgress);
  onCardProgressRef.current = onCardProgress;

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let cardTargets: CardTarget[] = [];
    let lastCardAmt = -1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const computeCardTargets = () => {
      const n = Math.max(projects.length, 1);
      const gap = 16;
      const usableW = Math.min(w * 0.88, 960);
      const cardW = (usableW - gap * (n - 1)) / n;
      const cardH = Math.min(cardW * 1.25, h * 0.42);
      const startX = (w - usableW) / 2;
      const y = h * 0.52;
      cardTargets = Array.from({ length: n }, (_, i) => ({
        x: startX + i * (cardW + gap) + cardW / 2,
        y: y + cardH / 2,
        w: cardW,
        h: cardH,
      }));
    };

    const seedFromPortrait = async () => {
      const img = new Image();
      img.decoding = "async";
      img.src = SCENE.portraitSrc;
      try {
        await img.decode();
      } catch {
        // Fallback if decode fails
      }

      const sample = document.createElement("canvas");
      const sw = 120;
      const sh = 150;
      sample.width = sw;
      sample.height = sh;
      const sctx = sample.getContext("2d", { willReadFrequently: true });
      if (!sctx || !img.naturalWidth) {
        seedFallback();
        return;
      }
      sctx.drawImage(img, 0, 0, sw, sh);
      const data = sctx.getImageData(0, 0, sw, sh).data;

      // Map portrait plane box into stage (mirrors CSS portrait size ~420px)
      const planeW = Math.min(w * 0.72, 420);
      const planeH = planeW * 1.25;
      const planeX = (w - planeW) / 2;
      const planeY = (h - planeH) / 2 - h * 0.02;

      const pts: { x: number; y: number; b: number }[] = [];
      for (let y = 0; y < sh; y += 2) {
        for (let x = 0; x < sw; x += 2) {
          const i = (y * sw + x) * 4;
          const r = data[i] ?? 0;
          const g = data[i + 1] ?? 0;
          const b = data[i + 2] ?? 0;
          const bright = (r + g + b) / 3;
          // Prefer mid/upper face luminance
          if (bright > 48 && bright < 230 && y > sh * 0.12 && y < sh * 0.78) {
            pts.push({
              x: planeX + (x / sw) * planeW,
              y: planeY + (y / sh) * planeH,
              b: bright,
            });
          }
        }
      }

      // Stratified pick ~160
      const count = Math.min(160, pts.length);
      const step = Math.max(1, Math.floor(pts.length / count));
      const picked = pts.filter((_, i) => i % step === 0).slice(0, count);
      if (!picked.length) {
        seedFallback();
        return;
      }

      computeCardTargets();
      particles = picked.map((p, i) => {
        const card = i % Math.max(projects.length, 1);
        const target = cardTargets[card] ?? cardTargets[0];
        const jitter = 18;
        return {
          ox: p.x,
          oy: p.y,
          tx: (target?.x ?? w / 2) + (Math.random() - 0.5) * jitter,
          ty: (target?.y ?? h / 2) + (Math.random() - 0.5) * jitter,
          r: 0.6 + (p.b / 255) * 1.8,
          a: 0.25 + (p.b / 255) * 0.55,
          phase: Math.random() * Math.PI * 2,
          card,
        };
      });
    };

    const seedFallback = () => {
      computeCardTargets();
      const planeW = Math.min(w * 0.72, 420);
      const planeH = planeW * 1.25;
      const planeX = (w - planeW) / 2;
      const planeY = (h - planeH) / 2;
      particles = Array.from({ length: 140 }, (_, i) => {
        const card = i % Math.max(projects.length, 1);
        const target = cardTargets[card] ?? cardTargets[0];
        return {
          ox: planeX + Math.random() * planeW,
          oy: planeY + Math.random() * planeH,
          tx: (target?.x ?? w / 2) + (Math.random() - 0.5) * 20,
          ty: (target?.y ?? h / 2) + (Math.random() - 0.5) * 20,
          r: 0.5 + Math.random() * 1.8,
          a: 0.2 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          card,
        };
      });
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      computeCardTargets();
      // Remap targets if particles already exist
      for (const p of particles) {
        const target = cardTargets[p.card] ?? cardTargets[0];
        if (!target) continue;
        p.tx = target.x + (Math.random() - 0.5) * 12;
        p.ty = target.y + (Math.random() - 0.5) * 12;
      }
    };

    const draw = () => {
      const p = progressRef.current;
      const speed = Math.min(velocityRef.current / 16, 2.5);
      ctx.clearRect(0, 0, w, h);

      // Visibility of constellation layer
      // Ambient twinkle from ~55%, dissolve peak 80%, morph to cards 80–100%
      const ambient = smoothstep(0.52, 0.72, p);
      const dissolve = smoothstep(0.72, 0.86, p);
      const toCards = smoothstep(0.84, 1, p);
      const layerAlpha = Math.max(ambient * 0.35, dissolve, toCards);
      const cardAmt = toCards;
      if (cardAmt !== lastCardAmt) {
        lastCardAmt = cardAmt;
        onCardProgressRef.current?.(cardAmt);
      }

      if (layerAlpha < 0.01) {
        raf = requestAnimationFrame(draw);
        return;
      }

      const t = performance.now() * 0.001;

      for (const part of particles) {
        // Constellation drift around origin
        const driftX = Math.sin(t * 0.7 + part.phase) * (8 + speed * 4);
        const driftY = Math.cos(t * 0.55 + part.phase) * (6 + speed * 3);
        const cx = part.ox + driftX;
        const cy = part.oy + driftY;

        // Lerp origin → card target
        const x = lerp(cx, part.tx, toCards);
        const y = lerp(cy, part.ty, toCards);

        const size =
          part.r *
          (0.5 + dissolve * 1.2 + ambient * 0.4) *
          (1 - toCards * 0.55 + speed * 0.08);
        const alpha =
          part.a *
          layerAlpha *
          (0.35 + dissolve * 0.65) *
          (1 - toCards * 0.25);

        ctx.beginPath();
        ctx.fillStyle = `rgba(232, 214, 180, ${Math.min(alpha, 0.95)})`;
        ctx.arc(x, y, Math.max(size, 0.3), 0, Math.PI * 2);
        ctx.fill();

        // Soft links in constellation phase
        if (dissolve > 0.4 && dissolve < 0.95 && part.card % 3 === 0) {
          const buddy = particles[(part.card + 7) % particles.length];
          if (buddy) {
            const bx = lerp(buddy.ox, buddy.tx, toCards);
            const by = lerp(buddy.oy, buddy.ty, toCards);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(232, 214, 180, ${0.08 * dissolve * (1 - toCards)})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(x, y);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    seedFallback();
    void seedFromPortrait();

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [enabled, projects, progressRef]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="constellation-canvas"
      aria-hidden="true"
    />
  );
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
