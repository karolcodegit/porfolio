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
      duration: 1.05,
      // Quartic ease-out: smooth, weighted glide without a rubber-band tail
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    let anchorTween: gsap.core.Tween | null = null;

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.(
        "a[href^='#']",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      event.preventDefault();
      window.history.pushState(null, "", id);

      // Ensure a closing mobile menu never leaves body scroll locked
      document.body.style.overflow = "";
      anchorTween?.kill();

      const getTargetY = () => {
        const pinSpacer = el.closest<HTMLElement>(".pin-spacer");
        const anchorEl = pinSpacer ?? el;
        const desktopOffset = window.matchMedia("(min-width: 801px)").matches
          ? Number(el.dataset.anchorDesktopOffset ?? 0)
          : 0;
        return Math.max(0, window.scrollY + anchorEl.getBoundingClientRect().top + desktopOffset);
      };

      // Drive the scroll with a per-frame target: pinned scenes can shift
      // offsets mid-flight as ScrollTrigger activates/deactivates pins.
      const state = { y: window.scrollY };
      lenis.scrollTo(getTargetY(), {
        duration: 1.0,
        force: true,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: () => {
          // Re-measure once pins settle, then correct any residual offset
          ScrollTrigger.refresh();
          const finalY = getTargetY();
          anchorTween = gsap.to(state, {
            y: finalY,
            duration: 0.25,
            ease: "power2.out",
            onUpdate: () => {
              lenis.scrollTo(state.y, { immediate: true, force: true });
            },
          });
        },
      });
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
      anchorTween?.kill();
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
