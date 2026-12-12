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

    const st = ScrollTrigger.create({
      trigger: board,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.fromTo(board, { y: 8 }, {
          y: 0,
          duration: 0.5,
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
      >
        <header className="now-header">
          <p className="now-kicker">{t.anchor}</p>
          <h2 className="now-title">{t.title}</h2>
          {t.lead ? <p className="now-lead">{t.lead}</p> : null}
        </header>
        <ul className="now-notes">
          {t.notes.map((note, index) => (
            <li key={note.id} className="now-note">
              <div className="now-note-meta">
                <span>{note.status}</span>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{note.title}</h3>
              <p>{note.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
