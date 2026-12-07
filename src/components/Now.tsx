"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** Notebook of active work — quiet fade-in, no spectacle. */
export function Now({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.now;

  useEffect(() => {
    if (reduced) return;
    const board = boardRef.current;
    if (!board) return;

    gsap.set(board, { opacity: 0 });
    const st = ScrollTrigger.create({
      trigger: board,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(board, {
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
        });
      },
    });

    return () => {
      st.kill();
    };
  }, [reduced, content.locale]);

  return (
    <section className="scene scene-now" id="now" ref={sectionRef}>
      <div
        className="now-board"
        ref={boardRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        <header className="now-header">
          <p className="now-kicker">{t.anchor}</p>
          <h2 className="now-title">{t.title}</h2>
          {t.lead ? <p className="now-lead">{t.lead}</p> : null}
        </header>
        <ul className="now-notes">
          {t.notes.map((note) => (
            <li key={note.id} className="now-note">
              {note.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
