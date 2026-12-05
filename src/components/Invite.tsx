'use client';

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FormEvent, useEffect, useRef } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** First-person invitation — the ask matters more than word-stagger effects. */
export function Invite({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.invite;

  useEffect(() => {
    if (reduced) return;
    const statement = statementRef.current;
    const panel = panelRef.current;
    const triggers: ScrollTrigger[] = [];

    if (statement) {
      gsap.set(statement, { opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: statement,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(statement, {
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
            });
          },
        }),
      );
    }

    if (panel) {
      gsap.set(panel, { opacity: 0 });
      triggers.push(
        ScrollTrigger.create({
          trigger: panel,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.to(panel, {
              opacity: 1,
              duration: 0.65,
              ease: "power2.out",
            });
          },
        }),
      );
    }

    return () => {
      triggers.forEach((t) => t.kill());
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
      <h2
        className="invite-statement"
        ref={reduced ? undefined : statementRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
        {t.statement}
      </h2>

      <div
        className="invite-board"
        ref={panelRef}
        style={reduced ? undefined : { opacity: 0 }}
      >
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
