"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import {
  addMagneticPull,
  APPLE_EASE,
  SCRUB_WEIGHT,
  SOFT_EASE,
  splitMaskedLines,
} from "../scroll/appleMotion";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  content: Content;
};

/** Direct contact actions plus a server-delivered form. */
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
    const section = sectionRef.current;
    const statement = statementRef.current;
    const panel = panelRef.current;
    if (!section || !statement || !panel) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      const kicker = section.querySelector<HTMLElement>(".invite-kicker");
      const lead = section.querySelector<HTMLElement>(".invite-lead");
      const email = panel.querySelector<HTMLElement>(".invite-email");
      const actions = panel.querySelector<HTMLElement>(".invite-actions");
      const details = panel.querySelector<HTMLElement>(".invite-details");
      const shell = section.querySelector<HTMLElement>(".invite-shell");
      const desktop = window.matchMedia("(min-width: 801px)").matches;
      const canPin = desktop && !!shell && shell.offsetHeight <= window.innerHeight * 0.82;

      const tl = gsap.timeline({
        defaults: { ease: APPLE_EASE },
        scrollTrigger: canPin
          ? {
              trigger: shell,
              start: "top 18%",
              end: "+=1000",
              pin: true,
              scrub: 0.75,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            }
          : { trigger: section, start: "top 86%", end: "top 36%", scrub: SCRUB_WEIGHT },
      });

      if (kicker) {
        tl.fromTo(kicker, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: SOFT_EASE }, 0);
      }
      const statementSplit = splitMaskedLines(statement);
      cleanups.push(() => statementSplit.revert());
      tl.fromTo(statementSplit.lines, { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.08 }, 0.06);
      if (lead) {
        tl.fromTo(lead, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, ease: SOFT_EASE }, 0.28);
      }
      if (email) {
        const emailSplit = splitMaskedLines(email);
        cleanups.push(() => emailSplit.revert());
        tl.fromTo(emailSplit.lines, { yPercent: 112 }, { yPercent: 0, duration: 1.1 }, 0.34);
      }
      if (actions) {
        tl.fromTo(actions, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: SOFT_EASE }, 0.46);
      }
      if (details) {
        tl.fromTo(details, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: SOFT_EASE }, 0.56);
      }

      const primaryAction = panel.querySelector<HTMLElement>(".invite-action--primary");
      if (primaryAction) cleanups.push(addMagneticPull(primaryAction, 0.2));
    }, section);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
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
    <section className="scene scene-invite" id={content.anchors.contact} ref={sectionRef} aria-labelledby="contact-title">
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
