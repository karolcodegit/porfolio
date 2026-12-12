"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** Direct contact actions only — no form or implied server-side delivery. */
export function Invite({ content }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLHeadingElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const reduced = useReducedMotion();
  const t = content.invite;

  useEffect(() => {
    if (reduced) return;
    const statement = statementRef.current;
    const panel = panelRef.current;
    const triggers: ScrollTrigger[] = [];

    if (statement) {
      triggers.push(
        ScrollTrigger.create({
          trigger: statement,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.fromTo(statement, { y: 10 }, {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
            });
          },
        }),
      );
    }

    if (panel) {
      triggers.push(
        ScrollTrigger.create({
          trigger: panel,
          start: "top 88%",
          once: true,
          onEnter: () => {
            gsap.fromTo(panel, { y: 8 }, {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power2.out",
            });
          },
        }),
      );
    }

    return () => triggers.forEach((trigger) => trigger.kill());
  }, [reduced, content.locale]);

  useEffect(() => {
    setCopied(false);
    setCopyError(false);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, [content.locale]);

  const copyEmail = async () => {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    setCopyError(false);

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(t.email);
      } else {
        const field = document.createElement("textarea");
        field.value = t.email;
        field.readOnly = true;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        field.setSelectionRange(0, field.value.length);
        const success = document.execCommand("copy");
        field.remove();
        if (!success) throw new Error("Copy command was rejected");
      }

      setCopied(true);
      resetTimerRef.current = setTimeout(() => setCopied(false), 3200);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <section className="scene scene-invite" id="contact" ref={sectionRef} aria-labelledby="contact-title">
      <div className="invite-shell">
        <header className="invite-header">
          <p className="invite-kicker">{t.anchor}</p>
          <h2 className="invite-statement" id="contact-title" ref={reduced ? undefined : statementRef}>
            {t.statement}
          </h2>
          <p className="invite-lead">{t.lead}</p>
        </header>

        <div className="invite-board" ref={panelRef}>
          <a className="invite-email" href={`mailto:${t.email}`}>
            {t.email}
          </a>

          <div className="invite-actions">
            <a className="invite-action invite-action--primary" href={`mailto:${t.email}`}>
              <span>{t.emailAction}</span>
              <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
                <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button className="invite-action invite-action--secondary" type="button" onClick={copyEmail}>
              {copied ? t.copiedAction : t.copyAction}
            </button>
          </div>

          <p className="invite-copy-status" id="copy-email-status" role="status" aria-live="polite">
            {copyError ? t.copyError : copied ? t.copiedAction : ""}
          </p>

          <div className="invite-details">
            <a className="invite-phone" href={t.phoneHref}>{t.phone}</a>
            <p className="invite-place">{t.locations}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
