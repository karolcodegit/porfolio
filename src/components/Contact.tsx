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

export function Contact({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const t = content.contact;

  useEffect(() => {
    const section = sectionRef.current;
    const glass = glassRef.current;
    if (!section || !glass || reduced) return;

    gsap.set(glass, {
      opacity: 0.2,
      filter: "blur(18px)",
      scale: 0.96,
      y: 40,
    });

    const tween = gsap.to(glass, {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
      y: 0,
      ease: "none",
      scrollTrigger: {
        trigger: glass,
        start: "top 85%",
        end: "top 50%",
        scrub: 0.7,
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
      <div className="contact-aurora" aria-hidden="true" />
      <div className="shell contact-shell">
        {reduced ? (
          <h2 className="contact-statement">{t.statement}</h2>
        ) : (
          <WordReveal
            as="h2"
            className="contact-statement"
            text={t.statement}
            triggerRef={sectionRef}
            scrub={0.55}
            start="top 80%"
            end="top 45%"
            stagger={0.05}
          />
        )}

        <div className="contact-glass" ref={glassRef}>
          <div className="contact-data">
            <p>{t.lead}</p>
            <div className="contact-links">
              <a href={`mailto:${t.email}`}>{t.email}</a>
              <a href={t.phoneHref}>{t.phone}</a>
              <p>{t.locations}</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <label htmlFor="contact-name">
              <span>{t.nameLabel}</span>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder={t.namePlaceholder}
              />
            </label>
            <label htmlFor="contact-email">
              <span>{t.emailLabel}</span>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder={t.emailPlaceholder}
              />
            </label>
            <label htmlFor="contact-message">
              <span>{t.messageLabel}</span>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder={t.messagePlaceholder}
              />
            </label>
            <button className="button-primary" type="submit">
              {t.submit}
            </button>
          </form>
        </div>

        <footer className="site-footer">
          <a className="monogram" href="#start">
            KZ<span>.</span>
          </a>
          <p>{content.footer.rights}</p>
          <a href="#start">{content.footer.top}</a>
        </footer>
      </div>
    </section>
  );
}
