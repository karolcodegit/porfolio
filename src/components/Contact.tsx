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

/** Unboxed contact — statement as the hero; form as bare editorial lines. */
export function Contact({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.contact;

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel || reduced) return;

    gsap.set(panel, { opacity: 0, filter: "blur(16px)", y: 48 });

    const tween = gsap.to(panel, {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: panel,
        start: "top 88%",
        end: "top 55%",
        scrub: 0.65,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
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
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact-field" aria-hidden="true" />

      {reduced ? (
        <h2 className="contact-statement">{t.statement}</h2>
      ) : (
        <WordReveal
          as="h2"
          className="contact-statement"
          text={t.statement}
          triggerRef={sectionRef}
          scrub={0.5}
          start="top 85%"
          end="top 48%"
          stagger={0.05}
        />
      )}

      <div className="contact-board" ref={panelRef}>
        <aside className="contact-aside">
          <p className="contact-lead">{t.lead}</p>
          <a className="contact-email" href={`mailto:${t.email}`}>
            {t.email}
          </a>
          <a className="contact-phone" href={t.phoneHref}>
            {t.phone}
          </a>
          <p className="contact-place">{t.locations}</p>
        </aside>

        <form className="contact-form" onSubmit={onSubmit}>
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
          <button className="contact-submit" type="submit">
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
