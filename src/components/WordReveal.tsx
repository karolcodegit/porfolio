'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type ElementType,
  type RefObject,
} from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** ScrollTrigger scrub timeline when true/number; otherwise plays once on enter. */
  scrub?: boolean | number;
  triggerRef?: RefObject<HTMLElement | null>;
  start?: string;
  end?: string;
  stagger?: number;
  delay?: number;
};

/**
 * Word-by-word reveal: blur → sharp + slight scale (not a generic fade-up).
 */
export function WordReveal({
  text,
  as: Tag = "span",
  className,
  style,
  scrub = false,
  triggerRef,
  start = "top 75%",
  end = "top 35%",
  stagger = 0.06,
  delay = 0,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const words = text.split(/(\s+)/).filter((w) => w.length > 0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const wordEls = root.querySelectorAll<HTMLElement>("[data-word]");
    const triggerEl = triggerRef?.current ?? root;

    gsap.set(wordEls, {
      opacity: 0,
      filter: "blur(14px)",
      scale: 0.92,
      rotateX: 18,
      transformOrigin: "50% 80%",
      transformPerspective: 600,
    });

    const tween = gsap.to(wordEls, {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      rotateX: 0,
      duration: scrub ? 1 : 0.85,
      ease: scrub ? "none" : "power3.out",
      stagger,
      delay: scrub ? 0 : delay,
      scrollTrigger: {
        trigger: triggerEl,
        start,
        end,
        scrub: scrub || false,
        once: !scrub,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [text, reduced, scrub, triggerRef, start, end, stagger, delay]);

  return (
    <Tag ref={rootRef} className={className} style={style}>
      {words.map((chunk, i) => {
        if (/^\s+$/.test(chunk)) {
          return <span key={`s-${i}`}>{chunk}</span>;
        }
        return (
          <span key={`w-${i}`} className="word-reveal-word" data-word>
            {chunk}
          </span>
        );
      })}
    </Tag>
  );
}
