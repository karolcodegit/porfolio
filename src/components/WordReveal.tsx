"use client";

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
import {
  READING_END,
  REVEAL_END,
  TEXT_CLEAR,
  TEXT_EXIT,
  TEXT_HIDDEN,
} from "../scroll/readableReveal";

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
  /** When scrubbing: fade out after reading (default true). */
  exit?: boolean;
};

/**
 * Word-by-word reveal. Scrub mode uses Reveal → Reading → Exit so text
 * is never left partially blurred while the visitor is meant to read.
 */
export function WordReveal({
  text,
  as: Tag = "span",
  className,
  style,
  scrub = false,
  triggerRef,
  start = "top 80%",
  end = "top 20%",
  stagger = 0.04,
  delay = 0,
  exit = true,
}: Props) {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const words = text.split(/(\s+)/).filter((w) => w.length > 0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) return;

    const wordEls = root.querySelectorAll<HTMLElement>("[data-word]");
    const triggerEl = triggerRef?.current ?? root;

    if (!scrub) {
      gsap.set(wordEls, {
        ...TEXT_HIDDEN,
        rotateX: 14,
        transformOrigin: "50% 80%",
        transformPerspective: 600,
      });

      const tween = gsap.to(wordEls, {
        ...TEXT_CLEAR,
        rotateX: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger: {
          trigger: triggerEl,
          start,
          once: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }

    gsap.set(wordEls, {
      ...TEXT_HIDDEN,
      rotateX: 12,
      y: 10,
      transformOrigin: "50% 80%",
      transformPerspective: 600,
    });

    const scrubAmount = typeof scrub === "number" ? scrub : 0.55;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        start,
        end,
        scrub: scrubAmount,
      },
    });

    // Reveal 0–20%: all words sharp by REVEAL_END
    tl.to(
      wordEls,
      {
        ...TEXT_CLEAR,
        rotateX: 0,
        y: 0,
        ease: "none",
        duration: REVEAL_END,
        stagger: { each: Math.min(stagger, 0.02), from: "start" },
      },
      0,
    );
    tl.set(wordEls, { ...TEXT_CLEAR, rotateX: 0, y: 0 }, REVEAL_END);

    // Reading 20–80%: hold fully readable
    tl.to(
      wordEls,
      { ...TEXT_CLEAR, rotateX: 0, y: 0, ease: "none", duration: READING_END - REVEAL_END },
      REVEAL_END,
    );

    // Exit 80–100%: opacity only — no blur
    if (exit) {
      tl.to(
        wordEls,
        { ...TEXT_EXIT, y: -10, ease: "none", duration: 1 - READING_END },
        READING_END,
      );
    } else {
      tl.to(
        wordEls,
        { ...TEXT_CLEAR, ease: "none", duration: 1 - READING_END },
        READING_END,
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [text, reduced, scrub, triggerRef, start, end, stagger, delay, exit]);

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
