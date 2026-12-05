'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollApi = {
  lenis: Lenis | null;
  /** Absolute scroll velocity (px/frame-ish), smoothed for particles. */
  velocity: number;
  reduced: boolean;
};

const SmoothScrollContext = createContext<SmoothScrollApi>({
  lenis: null,
  velocity: 0,
  reduced: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function useScrollVelocity() {
  return useContext(SmoothScrollContext).velocity;
}

type Props = {
  children: ReactNode;
};

/**
 * Lenis smooth scroll wired to GSAP ScrollTrigger.
 * Disabled entirely when prefers-reduced-motion is set.
 */
export function SmoothScrollProvider({ children }: Props) {
  const reduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [velocity, setVelocity] = useState(0);
  const velocitySmoothed = useRef(0);

  useEffect(() => {
    if (reduced) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.documentElement.classList.remove("has-smooth-scroll");
      return;
    }

    document.documentElement.classList.add("has-smooth-scroll");

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      event.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2 });
    };
    document.addEventListener("click", onAnchorClick);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
      const raw = Math.abs(lenis.velocity);
      velocitySmoothed.current += (raw - velocitySmoothed.current) * 0.12;
      const next = Math.round(velocitySmoothed.current * 20) / 20;
      setVelocity((prev) => (prev === next ? prev : next));
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    // Allow layout to settle, then refresh triggers
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 80);

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("has-smooth-scroll");
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [reduced]);

  const value = useMemo(
    () => ({
      lenis: lenisRef.current,
      velocity,
      reduced,
    }),
    [velocity, reduced],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
