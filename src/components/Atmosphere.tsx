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
  depth: number;
};

type Wisp = {
  x: number;
  y: number;
  len: number;
  ang: number;
  speed: number;
  depth: number;
};

/**
 * Fixed volumetric atmosphere — layered depth planes, drifting light volumes,
 * faint shafts + wisps. Canvas 2D only. DPR capped; pauses when hidden;
 * static under reduced-motion.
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

    const blobs: Blob[] = [
      { x: 0.72, y: 0.26, r: 0.44, vx: 0.000011, vy: 0.000007, color: "30,58,95", depth: 0.35 },
      { x: 0.2, y: 0.64, r: 0.4, vx: -0.000009, vy: 0.000006, color: "15,118,110", depth: 0.55 },
      { x: 0.48, y: 0.16, r: 0.3, vx: 0.000007, vy: -0.000008, color: "212,165,116", depth: 0.2 },
      { x: 0.88, y: 0.7, r: 0.36, vx: -0.000008, vy: -0.000005, color: "30,58,95", depth: 0.7 },
      { x: 0.38, y: 0.48, r: 0.22, vx: 0.000005, vy: 0.000004, color: "125,180,220", depth: 0.45 },
    ];

    const wisps: Wisp[] = [
      { x: 0.15, y: 0.35, len: 0.22, ang: -0.4, speed: 0.00004, depth: 0.3 },
      { x: 0.62, y: 0.55, len: 0.28, ang: 0.25, speed: 0.00003, depth: 0.6 },
      { x: 0.78, y: 0.22, len: 0.18, ang: 0.7, speed: 0.00005, depth: 0.25 },
      { x: 0.32, y: 0.78, len: 0.2, ang: -0.9, speed: 0.000035, depth: 0.75 },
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

    const drawPlanes = (parallax: number, ptrParallaxX: number, ptrParallaxY: number) => {
      // Far plane
      const far = ctx.createLinearGradient(0, 0, w, h);
      far.addColorStop(0, "#0a101a");
      far.addColorStop(0.45, "#0C111B");
      far.addColorStop(1, "#0e1522");
      ctx.fillStyle = far;
      ctx.fillRect(0, 0, w, h);

      // Mid depth wash (moves opposite to pointer)
      const mid = ctx.createRadialGradient(
        w * 0.55 + ptrParallaxX * 0.4,
        h * 0.3 + parallax * 0.35 + ptrParallaxY * 0.25,
        0,
        w * 0.55,
        h * 0.35,
        Math.max(w, h) * 0.7,
      );
      mid.addColorStop(0, "rgba(30,58,95,0.28)");
      mid.addColorStop(0.55, "rgba(17,24,39,0.12)");
      mid.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = mid;
      ctx.fillRect(0, 0, w, h);

      // Near cool veil
      const near = ctx.createLinearGradient(0, h * 0.15 + parallax * 0.15, 0, h);
      near.addColorStop(0, "rgba(17,24,39,0.08)");
      near.addColorStop(0.5, "rgba(12,17,27,0)");
      near.addColorStop(1, "rgba(8,12,20,0.45)");
      ctx.fillStyle = near;
      ctx.fillRect(0, 0, w, h);
    };

    const drawStatic = () => {
      drawPlanes(0, 0, 0);
      for (const b of blobs) {
        const gx = b.x * w;
        const gy = b.y * h;
        const rad = b.r * Math.max(w, h);
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
        g.addColorStop(0, `rgba(${b.color}, 0.26)`);
        g.addColorStop(0.45, `rgba(${b.color}, 0.09)`);
        g.addColorStop(1, `rgba(${b.color}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      const shaft = ctx.createLinearGradient(w * 0.55, 0, w * 0.75, h);
      shaft.addColorStop(0, "rgba(125,180,220,0.07)");
      shaft.addColorStop(0.5, "rgba(30,58,95,0.04)");
      shaft.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft;
      ctx.fillRect(0, 0, w, h);
    };

    const drawWisp = (ws: Wisp, elapsed: number, parallax: number, px: number, py: number) => {
      const drift = (elapsed * ws.speed) % 1;
      const x =
        ((ws.x + drift * 0.15) % 1) * w + px * ws.depth * 12;
      const y = ws.y * h + parallax * ws.depth * 28 + py * ws.depth * 8;
      const len = ws.len * Math.max(w, h);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ws.ang + Math.sin(elapsed * 0.00012 + ws.depth) * 0.08);
      const g = ctx.createLinearGradient(0, 0, len, 0);
      g.addColorStop(0, "rgba(160,200,255,0)");
      g.addColorStop(0.45, `rgba(160,200,255,${0.045 + ws.depth * 0.03})`);
      g.addColorStop(1, "rgba(160,200,255,0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.2 + ws.depth * 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.45, -8, len, 2);
      ctx.stroke();
      ctx.restore();
    };

    const draw = (now: number) => {
      if (!running) return;
      const elapsed = now - t0;
      const parallax = scrollY * 0.045;
      const px = ptrX * 22;
      const py = ptrY * 14;

      drawPlanes(parallax, px, py);

      for (const b of blobs) {
        if (!reduced) {
          b.x += b.vx * 16;
          b.y += b.vy * 16;
          if (b.x < 0.05 || b.x > 0.95) b.vx *= -1;
          if (b.y < 0.08 || b.y > 0.92) b.vy *= -1;
        }
        const gx = b.x * w + px * b.depth;
        const gy = b.y * h + parallax * (b.depth * 36) + py * b.depth;
        const pulse = reduced ? 1 : 0.9 + Math.sin(elapsed * 0.00016 + b.x * 8) * 0.1;
        const rad = b.r * Math.max(w, h) * pulse;
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, rad);
        const a0 = b.color.startsWith("212") ? 0.13 : b.color.startsWith("125") ? 0.12 : 0.24;
        g.addColorStop(0, `rgba(${b.color}, ${a0})`);
        g.addColorStop(0.4, `rgba(${b.color}, ${a0 * 0.38})`);
        g.addColorStop(1, `rgba(${b.color}, 0)`);
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(gx, gy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      // volumetric shafts (two depths)
      ctx.save();
      ctx.translate(w * 0.6 + px * 0.3, -h * 0.06 + parallax * 0.28);
      ctx.rotate(0.16);
      const shaft = ctx.createLinearGradient(0, 0, w * 0.24, h * 1.25);
      shaft.addColorStop(0, "rgba(170,205,255,0.055)");
      shaft.addColorStop(0.35, "rgba(30,58,95,0.09)");
      shaft.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft;
      ctx.fillRect(-w * 0.08, 0, w * 0.3, h * 1.3);
      ctx.restore();

      ctx.save();
      ctx.translate(w * 0.28 + px * 0.15, -h * 0.1 + parallax * 0.18);
      ctx.rotate(-0.12);
      const shaft2 = ctx.createLinearGradient(0, 0, w * 0.16, h * 1.1);
      shaft2.addColorStop(0, "rgba(15,118,110,0.04)");
      shaft2.addColorStop(0.5, "rgba(30,58,95,0.05)");
      shaft2.addColorStop(1, "rgba(12,17,27,0)");
      ctx.fillStyle = shaft2;
      ctx.fillRect(0, 0, w * 0.18, h * 1.15);
      ctx.restore();

      if (!reduced) {
        for (const ws of wisps) drawWisp(ws, elapsed, parallax, px, py);
      }

      // fog veil
      const fog = ctx.createLinearGradient(0, 0, 0, h);
      fog.addColorStop(0, "rgba(17,24,39,0.32)");
      fog.addColorStop(0.4, "rgba(12,17,27,0.06)");
      fog.addColorStop(1, "rgba(12,17,27,0.58)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);

      if (!reduced) {
        raf = requestAnimationFrame(draw);
      }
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
    if (reduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(draw);
    }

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
