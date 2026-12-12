"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { APPLE_EASE, SCRUB_WEIGHT, SOFT_EASE, splitMaskedLines } from "../scroll/appleMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

function NowVisual({ id }: { id: string }) {
  if (id === "ceea-ai-bot") {
    return (
      <div className="now-note-visual now-note-visual--ai" aria-hidden="true">
        <svg viewBox="0 0 180 180" role="presentation">
          <g className="now-ai-orbit">
            <circle cx="90" cy="90" r="67" />
            <circle cx="90" cy="90" r="53" />
          </g>
          <g className="now-ai-links">
            <path d="M90 90 37 49" />
            <path d="M90 90 145 52" />
            <path d="M90 90 143 132" />
            <path d="M90 90 40 137" />
          </g>
          <g className="now-ai-nodes">
            <circle cx="37" cy="49" r="5" />
            <circle cx="145" cy="52" r="5" />
            <circle cx="143" cy="132" r="5" />
            <circle cx="40" cy="137" r="5" />
          </g>
          <g className="now-ai-core">
            <circle cx="90" cy="90" r="31" />
            <path d="m90 70 5.3 14.7L110 90l-14.7 5.3L90 110l-5.3-14.7L70 90l14.7-5.3Z" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="now-note-visual now-note-visual--panel" aria-hidden="true">
      <div className="now-panel-window">
        <div className="now-panel-topbar">
          <span />
          <span />
          <span />
        </div>
        <div className="now-panel-body">
          <div className="now-panel-sidebar">
            <span />
            <span />
            <span />
          </div>
          <div className="now-panel-content">
            <span className="now-panel-heading" />
            <span className="now-panel-copy" />
            <div className="now-panel-chart">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
        <span className="now-panel-scan" />
      </div>
    </div>
  );
}

/** Active work journal — a pinned, animated overview of current project tracks. */
export function Now({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.now;

  useEffect(() => {
    if (reduced) return;
    const board = boardRef.current;
    if (!board) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const kicker = board.querySelector<HTMLElement>(".now-kicker");
      const title = board.querySelector<HTMLElement>(".now-title");
      const lead = board.querySelector<HTMLElement>(".now-lead");
      const notes = gsap.utils.toArray<HTMLElement>(".now-note");
      const visuals = gsap.utils.toArray<HTMLElement>(".now-note-visual");
      const desktop = window.matchMedia("(min-width: 801px)").matches;
      const canPin = desktop && board.offsetHeight <= window.innerHeight * 0.82;

      const tl = gsap.timeline({
        defaults: { ease: APPLE_EASE },
        scrollTrigger: canPin
          ? {
              trigger: board,
              start: "top 18%",
              end: "+=1000",
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            }
          : { trigger: board, start: "top 86%", end: "top 40%", scrub: SCRUB_WEIGHT },
      });

      if (kicker) {
        tl.fromTo(kicker, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: SOFT_EASE }, 0);
      }
      if (title) {
        const split = splitMaskedLines(title);
        cleanups.push(() => split.revert());
        tl.fromTo(split.lines, { yPercent: 108 }, { yPercent: 0, duration: 1.05, stagger: 0.08 }, 0.05);
      }
      if (lead) {
        tl.fromTo(lead, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, ease: SOFT_EASE }, 0.22);
      }
      tl.fromTo(
        notes,
        { y: 64, opacity: 0, rotateX: 7, transformPerspective: 900 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.15, stagger: 0.2, ease: APPLE_EASE },
        0.12,
      );
      tl.fromTo(
        visuals,
        { scale: 0.82, rotate: -5, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: APPLE_EASE },
        0.28,
      );
    }, board);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [reduced, content.locale]);

  return (
    <section
      className="scene scene-now"
      id={content.anchors.now}
      ref={sectionRef}
      data-anchor-desktop-offset="650"
    >
      <div className="now-board" ref={boardRef}>
        <div className="now-board-aura" aria-hidden="true" />
        <header className="now-header">
          <p className="now-kicker">{t.anchor}</p>
          <h2 className="now-title">{t.title}</h2>
          {t.lead ? <p className="now-lead">{t.lead}</p> : null}
          <div className="now-header-signal" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </header>
        <ul className="now-notes">
          {t.notes.map((note, index) => (
            <li key={note.id} className="now-note">
              <div className="now-note-card">
                <div className="now-note-copy">
                  <div className="now-note-meta">
                    <span className="now-note-status">
                      <i aria-hidden="true" />
                      {note.status}
                    </span>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </div>
                <NowVisual id={note.id} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
