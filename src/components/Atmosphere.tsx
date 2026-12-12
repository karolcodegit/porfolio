"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type Volume = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
  depth: number;
  a: number;
};

/**
 * Living environment behind the identity scene — volumetric fog, slow light
 * volumes, faint shafts. Almost imperceptible motion. DPR capped; pauses when
 * hidden; static under reduced-motion. No decorative website glows.
 */
export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let scrollY = 0;
    let t0 = performance.now();
    let ptrX = 0;
    let ptrY = 0;

    // Slow volumes — cool depth + warm fill + subtle teal accent
    const volumes: Volume[] = [
      { x: 0.52, y: 0.3, r: 0.5, vx: 0.000004, vy: 0.000003, color: "36,68,110", depth: 0.25, a: 0.2 },
      { x: 0.2, y: 0.58, r: 0.42, vx: -0.000003, vy: 0.000002, color: "19,34,58", depth: 0.55, a: 0.16 },
      { x: 0.8, y: 0.58, r: 0.38, vx: -0.0000025, vy: -0.000002, color: "20,128,118", depth: 0.45, a: 0.1 },
      { x: 0.48, y: 0.74, r: 0.44, vx: 0.000002, vy: -0.000003, color: "12,17,27", depth: 0.7, a: 0.2 },
      { x: 0.62, y: 0.26, r: 0.24, vx: 0.000003, vy: 0.000002, color: "212,165,116", depth: 0.2, a: 0.05 },
    ];

    const resize = () => {
      const mobile = window.matchMedia("(max-width: 800px)").matches;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paintBase = (parallax: number, px: number, py: number) => {
      ctx.fillStyle = "#0C111B";
      ctx.fillRect(0, 0, w, h);

      // Far depth plane
      const far = ctx.createRadialGradient(
        w * 0.5 + px * 0.15,
        h * 0.28 + parallax * 0.2 + py * 0.1,
        0,
        w * 0.5,
        h * 0.4,
        Math.max(w, h) * 0.85,
      );
      far.addColorStop(0, "rgba(30,58,95,0.12)");
      far.addColorStop(0.55, "rgba(14,20,32,0.42)");
      far.addColorStop(1, "rgba(8,12,18,1)");
      ctx.fillStyle = far;
      ctx.fillRect(0, 0, w, h);
    };

    const paintVolumes = (
      elapsed: number,
      parallax: number,
      px: number,
      py: number,
      animate: boolean,
    ) => {
      for (const v of volumes) {
        if (animate) {
          v.x += v.vx * 16;
          v.y += v.vy * 16;
          if (v.x < 0.08 || v.x > 0.92) v.vx *= -1;
          if (v.y < 0.1 || v.y > 0.9) v.vy *= -1;
        }
        const gx = v.x * w + px * v.depth * 0.6;
        const gy = v.y * h + parallax * v.depth * 28 + py * v.depth * 0.5;
        const pulse = animate
          ? 0.96 + Math.sin(elapsed * 0.00008 + v.depth * 6) * 0.04
          : 1;
        const rad = v.r * Math.max(w, h) * pulse;
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
        g.addColorStop(0, `rgba(${v.color}, ${v.a})`);
        g.addColorStop(0.45, `rgba(${v.color}, ${v.a * 0.35})`);
        g.addColorStop(1, `rgba(${v.color}, 0)`);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gx, gy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const paintShafts = (parallax: number, px: number) => {
      ctx.save();
      ctx.translate(w * 0.58 + px * 0.2, -h * 0.08 + parallax * 0.22);
      ctx.rotate(0.14);
      const shaft = ctx.createLinearGradient(0, 0, w * 0.2, h * 1.2);
      shaft.addColorStop(0, "rgba(160,195,235,0.02)");
      shaft.addColorStop(0.4, "rgba(30,58,95,0.035)");
      shaft.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft;
      ctx.fillRect(-w * 0.06, 0, w * 0.22, h * 1.25);
      ctx.restore();

      ctx.save();
      ctx.translate(w * 0.34 + px * 0.1, -h * 0.12 + parallax * 0.12);
      ctx.rotate(-0.08);
      const shaft2 = ctx.createLinearGradient(0, 0, w * 0.12, h);
      shaft2.addColorStop(0, "rgba(15,118,110,0.015)");
      shaft2.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft2;
      ctx.fillRect(0, 0, w * 0.14, h * 1.1);
      ctx.restore();
    };

    /**
     * Unique signature layer: slow topographic contour lines (flow map).
     * Nods to mapping chaotic processes into calm, ordered systems.
     */
    const paintTopography = (elapsed: number, parallax: number, px: number, py: number, animate: boolean) => {
      const t = animate ? elapsed * 0.000035 : 0;
      const lines = 16;
      const span = Math.max(w, h) * 1.5;
      const left = (w - span) / 2 + px * 0.35;
      const top = (h - span) / 2 + parallax * 0.32 + py * 0.3;
      const step = span / (lines - 1);

      ctx.save();
      ctx.lineWidth = 1;
      for (let i = 0; i < lines; i++) {
        const yBase = top + i * step;
        const phase = i * 0.42 + t;
        ctx.beginPath();
        for (let s = 0; s <= 24; s++) {
          const u = s / 24;
          const x = left + u * span;
          const wave =
            Math.sin(u * 3.1 + phase) * 22 +
            Math.cos(u * 5.7 - phase * 0.8 + i * 0.25) * 14 +
            Math.sin(u * 1.4 + phase * 0.5) * 30;
          const y = yBase + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const fade = Math.sin((i / (lines - 1)) * Math.PI);
        ctx.strokeStyle = i % 4 === 0
          ? `rgba(88, 183, 176, ${0.085 * fade})`
          : `rgba(110, 148, 196, ${0.06 * fade})`;
        ctx.stroke();
      }
      ctx.restore();
    };

    const paintFog = () => {
      const fog = ctx.createLinearGradient(0, 0, 0, h);
      fog.addColorStop(0, "rgba(12,17,27,0.4)");
      fog.addColorStop(0.35, "rgba(12,17,27,0.05)");
      fog.addColorStop(0.7, "rgba(12,17,27,0.2)");
      fog.addColorStop(1, "rgba(8,11,16,0.72)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);
    };

    const drawStatic = () => {
      paintBase(0, 0, 0);
      paintVolumes(0, 0, 0, 0, false);
      paintTopography(0, 0, 0, 0, false);
      paintShafts(0, 0);
      paintFog();
    };

    const draw = (now: number) => {
      if (!running) return;
      const elapsed = now - t0;
      const parallax = scrollY * 0.035;
      const px = ptrX * 14;
      const py = ptrY * 10;

      paintBase(parallax, px, py);
      paintVolumes(elapsed, parallax, px, py, !reduced);
      paintTopography(elapsed, parallax, px, py, !reduced);
      paintShafts(parallax, px);
      paintFog();

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };
    const onPointer = (event: PointerEvent) => {
      const ww = window.innerWidth || 1;
      const hh = window.innerHeight || 1;
      ptrX = (event.clientX / ww - 0.5) * 2;
      ptrY = (event.clientY / hh - 0.5) * 2;
    };
    const onVis = () => {
      running = document.visibilityState === "visible";
      if (running && !reduced) {
        t0 = performance.now();
        raf = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(raf);
      }
    };

    resize();
    onScroll();
    if (reduced) drawStatic();
    else raf = requestAnimationFrame(draw);

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);

  return (
    <div className="atmosphere" aria-hidden="true">
      <canvas ref={canvasRef} className="atmosphere-canvas" />
      <div className="atmosphere-grain" />
      <div className="atmosphere-vignette" />
    </div>
  );
}
