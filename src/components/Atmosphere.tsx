"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type Blob = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
};

/**
 * Fixed volumetric atmosphere — deep navy fog, drifting light, soft shafts.
 * Canvas 2D only (no new deps). Pauses when tab hidden; static under reduced-motion.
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

    const blobs: Blob[] = [
      { x: 0.72, y: 0.28, r: 0.42, vx: 0.000012, vy: 0.000008, color: "30,58,95" },
      { x: 0.22, y: 0.62, r: 0.38, vx: -0.00001, vy: 0.000006, color: "15,118,110" },
      { x: 0.48, y: 0.18, r: 0.28, vx: 0.000007, vy: -0.000009, color: "212,165,116" },
      { x: 0.85, y: 0.72, r: 0.34, vx: -0.000008, vy: -0.000005, color: "30,58,95" },
    ];

    const resize = () => {
      const mobile = window.matchMedia("(max-width: 800px)").matches;
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.35);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawStatic = () => {
      ctx.fillStyle = "#0C111B";
      ctx.fillRect(0, 0, w, h);
      for (const b of blobs) {
        const gx = b.x * w;
        const gy = b.y * h;
        const rad = b.r * Math.max(w, h);
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
        g.addColorStop(0, `rgba(${b.color}, 0.28)`);
        g.addColorStop(0.45, `rgba(${b.color}, 0.1)`);
        g.addColorStop(1, `rgba(${b.color}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      // soft shaft
      const shaft = ctx.createLinearGradient(w * 0.55, 0, w * 0.75, h);
      shaft.addColorStop(0, "rgba(125,180,220,0.07)");
      shaft.addColorStop(0.5, "rgba(30,58,95,0.04)");
      shaft.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft;
      ctx.fillRect(0, 0, w, h);
    };

    const draw = (now: number) => {
      if (!running) return;
      const elapsed = now - t0;
      const parallax = scrollY * 0.04;

      ctx.fillStyle = "#0C111B";
      ctx.fillRect(0, 0, w, h);

      for (const b of blobs) {
        if (!reduced) {
          b.x += b.vx * 16;
          b.y += b.vy * 16;
          if (b.x < 0.05 || b.x > 0.95) b.vx *= -1;
          if (b.y < 0.08 || b.y > 0.92) b.vy *= -1;
        }
        const gx = b.x * w;
        const gy = b.y * h + parallax * (b.r * 40);
        const pulse = reduced ? 1 : 0.92 + Math.sin(elapsed * 0.00018 + b.x * 8) * 0.08;
        const rad = b.r * Math.max(w, h) * pulse;
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
        const a0 = b.color.startsWith("212") ? 0.14 : 0.26;
        g.addColorStop(0, `rgba(${b.color}, ${a0})`);
        g.addColorStop(0.4, `rgba(${b.color}, ${a0 * 0.4})`);
        g.addColorStop(1, `rgba(${b.color}, 0)`);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gx, gy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // volumetric shaft
      ctx.save();
      ctx.translate(w * 0.62, -h * 0.05 + parallax * 0.3);
      ctx.rotate(0.18);
      const shaft = ctx.createLinearGradient(0, 0, w * 0.22, h * 1.2);
      shaft.addColorStop(0, "rgba(160,200,255,0.05)");
      shaft.addColorStop(0.35, "rgba(30,58,95,0.08)");
      shaft.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft;
      ctx.fillRect(-w * 0.08, 0, w * 0.28, h * 1.25);
      ctx.restore();

      // fog veil
      const fog = ctx.createLinearGradient(0, 0, 0, h);
      fog.addColorStop(0, "rgba(17,24,39,0.35)");
      fog.addColorStop(0.45, "rgba(12,17,27,0.08)");
      fog.addColorStop(1, "rgba(12,17,27,0.55)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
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
    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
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
