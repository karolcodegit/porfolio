'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FormEvent, useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { WordReveal } from "./WordReveal";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** First-person invitation — talk to Karol, not “contact us”. */
export function Invite({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.invite;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || reduced) return;

    gsap.set(panel, { opacity: 0, filter: "blur(12px)", y: 28, scale: 0.98 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: panel,
        start: "top 90%",
        end: "top 40%",
        scrub: 0.5,
      },
    });
    // Reveal 0–20%, then hold fully readable (no exit blur)
    tl.to(
      panel,
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        scale: 1,
        ease: "none",
        duration: 0.2,
      },
      0,
    );
    tl.set(panel, { opacity: 1, filter: "blur(0px)", y: 0, scale: 1 }, 0.2);
    tl.to(
      panel,
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        scale: 1,
        ease: "none",
        duration: 0.8,
      },
      0.2,
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [reduced, content.locale]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(t.mailSubject(name));
    const body = encodeURIComponent(t.mailBody(message, email));
    window.location.href = `mailto:${t.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="scene scene-invite" id="invite" ref={sectionRef}>
      <div className="invite-field" aria-hidden="true" />

      {reduced ? (
        <h2 className="invite-statement">{t.statement}</h2>
      ) : (
        <WordReveal
          as="h2"
          className="invite-statement"
          text={t.statement}
          triggerRef={sectionRef}
          scrub={0.5}
          start="top 88%"
          end="top 35%"
          stagger={0.03}
          exit={false}
        />
      )}

      <div className="invite-board" ref={panelRef}>
        <aside className="invite-aside">
          <p className="invite-lead">{t.lead}</p>
          <a className="invite-email" href={`mailto:${t.email}`}>
            {t.email}
          </a>
          <a className="invite-phone" href={t.phoneHref}>
            {t.phone}
          </a>
          <p className="invite-place">{t.locations}</p>
        </aside>

        <form className="invite-form" onSubmit={onSubmit}>
          <label>
            <span>{t.nameLabel}</span>
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={t.namePlaceholder}
            />
          </label>
          <label>
            <span>{t.emailLabel}</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder={t.emailPlaceholder}
            />
          </label>
          <label className="is-message">
            <span>{t.messageLabel}</span>
            <textarea
              name="message"
              rows={3}
              required
              placeholder={t.messagePlaceholder}
            />
          </label>
          <button className="invite-submit" type="submit">
            {t.submit}
            <i aria-hidden="true" />
          </button>
        </form>
      </div>

      <footer className="site-footer">
        <a className="monogram" href="#start">
          KZ
        </a>
        <p>{content.footer.rights}</p>
        <a href="#start">{content.footer.top}</a>
      </footer>
    </section>
  );
}
