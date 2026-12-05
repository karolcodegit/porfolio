import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PortraitScene } from "./PortraitScene";
import { WordReveal } from "./WordReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

export function Hero({ content }: Props) {
  const ref = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef<HTMLUListElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const t = content.hero;

  useEffect(() => {
    const section = ref.current;
    const copy = copyRef.current;
    const roles = rolesRef.current;
    const cue = cueRef.current;
    if (!section || !copy || reduced) return;

    const roleItems = roles?.querySelectorAll("li") ?? [];

    gsap.set(roleItems, {
      opacity: 0,
      filter: "blur(10px)",
      scale: 0.94,
    });
    if (cue) gsap.set(cue, { opacity: 0.35 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.65,
      },
    });

    tl.to(
      copy,
      {
        yPercent: -14,
        opacity: 0,
        filter: "blur(8px)",
        scale: 0.96,
        ease: "none",
        duration: 1,
      },
      0.35,
    );

    if (roleItems.length) {
      tl.to(
        roleItems,
        {
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          stagger: 0.08,
          ease: "none",
          duration: 0.35,
        },
        0.08,
      );
      tl.to(
        roleItems,
        {
          opacity: 0,
          filter: "blur(6px)",
          y: -20,
          stagger: 0.04,
          ease: "none",
          duration: 0.3,
        },
        0.55,
      );
    }

    if (cue) {
      tl.to(cue, { opacity: 0, y: -12, ease: "none", duration: 0.25 }, 0.2);
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale]);

  return (
    <section className="hero" id="start" ref={ref}>
      <div className="hero-stage">
        <PortraitScene alt={t.portraitAlt} triggerRef={ref} />

        <div className="hero-copy" ref={copyRef}>
          {reduced ? (
            <h1 className="hero-headline">{t.headline}</h1>
          ) : (
            <WordReveal
              as="h1"
              className="hero-headline"
              text={t.headline}
              scrub={0.5}
              triggerRef={ref}
              start="top top"
              end="35% top"
              stagger={0.05}
            />
          )}
          <ul className="hero-roles" ref={rolesRef}>
            {t.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>

        <a
          className="scroll-cue"
          href="#story"
          aria-label={t.scrollAria}
          ref={cueRef}
        >
          <span>{t.scroll}</span>
          <i />
        </a>
      </div>
    </section>
  );
}
