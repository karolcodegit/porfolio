"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollApi = {
  lenis: Lenis | null;
  reduced: boolean;
};

const SmoothScrollContext = createContext<SmoothScrollApi>({
  lenis: null,
  reduced: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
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

  useEffect(() => {
    if (reduced) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      document.documentElement.classList.remove("has-smooth-scroll");
      return;
    }

    document.documentElement.classList.add("has-smooth-scroll");

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.(
        "a[href^='#']",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (!el) return;
      event.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.15 });
    };
    document.addEventListener("click", onAnchorClick);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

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
      reduced,
    }),
    [reduced],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
