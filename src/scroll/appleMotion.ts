import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/**
 * Motion language inspired by Apple product pages & keynotes:
 * - decisive start with a long, velvet deceleration (expo.out)
 * - masked line reveals for display type (never clipped descenders)
 * - gentle, weighted scroll scrubbing for spatial continuity
 * - micro-interactions (magnetic CTAs) restricted to fine pointers
 */
export const APPLE_EASE = "expo.out";
export const SOFT_EASE = "power3.out";
export const SCRUB_WEIGHT = 1.1;

/** CSS cubic-bezier equivalent of expo.out for stylesheets. */
export const APPLE_CSS_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

type SplitTarget = string | Element | ArrayLike<Element>;

/**
 * Split display copy into masked lines with breathing room for Polish
 * diacritics (ą, ę, j, y) when line-height is tight (~1.0).
 */
export function splitMaskedLines(
  target: SplitTarget,
  vars: Record<string, unknown> = {},
  onLines?: (lines: Element[]) => void,
) {
  return new SplitText(target, {
    type: "lines",
    mask: "lines",
    linesClass: "apple-mask-line",
    // Keep DOM nodes stable so scroll-scrubbed tweens never lose their targets
    autoSplit: false,
    onSplit(self) {
      onLines?.(self.lines);
    },
    ...vars,
  });
}

/**
 * Subtle magnetic pull toward the cursor on primary buttons.
 * Returns a cleanup function; no-op on touch / reduced motion.
 */
export function addMagneticPull(element: HTMLElement, strength = 0.22) {
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return () => {};
  }

  const xTo = gsap.quickTo(element, "x", { duration: 0.45, ease: SOFT_EASE });
  const yTo = gsap.quickTo(element, "y", { duration: 0.45, ease: SOFT_EASE });

  const onMove = (event: PointerEvent) => {
    const rect = element.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    xTo(relX * strength);
    yTo(relY * strength);
  };

  const onLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.45)",
      overwrite: true,
    });
  };

  element.addEventListener("pointermove", onMove);
  element.addEventListener("pointerleave", onLeave);

  return () => {
    element.removeEventListener("pointermove", onMove);
    element.removeEventListener("pointerleave", onLeave);
    gsap.killTweensOf(element);
  };
}
