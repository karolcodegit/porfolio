"use client";

import gsap from "gsap";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Content } from "../content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { APPLE_EASE } from "../scroll/appleMotion";

type Props = {
  content: Content;
};

export function Nav({ content }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const t = content.nav;
  const otherLocaleHref = content.locale === "pl" ? "/en" : "/";
  const otherLocale = content.locale === "pl" ? "en" : "pl";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    navRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return () => { document.body.style.overflow = ""; };

    const nav = navRef.current;
    const toggle = toggleRef.current;
    const links = Array.from(nav?.querySelectorAll<HTMLElement>("a[href]") ?? []);
    const focusable = [...links, ...(toggle ? [toggle] : [])];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 801px)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  useEffect(() => {
    if (reduced || !headerRef.current) return;
    const inner = headerRef.current.querySelector(".site-nav-inner");
    const tween = gsap.fromTo(
      inner,
      { y: -16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.0,
        ease: APPLE_EASE,
        delay: 0.15,
        // Clear transform so fixed-position mobile menu uses the viewport, not the bar
        onComplete: () => gsap.set(inner, { clearProps: "transform,opacity" }),
      },
    );
    return () => {
      tween.kill();
    };
  }, [reduced]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className={`site-nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="site-nav-inner">
        <a className="monogram" href="#start" aria-label={t.homeAria} onClick={close}>
          <img src="/brand/kz-horizontal.svg" alt="" aria-hidden="true" />
        </a>

        <div className="nav-rail">
          <nav className={open ? "nav-links is-open" : "nav-links"} id="main-nav" ref={navRef}>
            <a href="#start" onClick={close}>{t.home}</a>
            <a href={`#${content.anchors.projects}`} onClick={close}>{t.projects}</a>
            <a href={`#${content.anchors.about}`} onClick={close}>{t.about}</a>
            <a href={`#${content.anchors.now}`} onClick={close}>{t.now}</a>
            <a href={`#${content.anchors.contact}`} onClick={close}>{t.contact}</a>
            <Link
              href={otherLocaleHref}
              className="lang-toggle"
              onClick={close}
              aria-label={t.langAria}
              hrefLang={otherLocale}
              lang={otherLocale}
            >
              {t.langLabel}
            </Link>
            <div className="nav-mobile-foot">
              <a className="nav-mobile-email" href={`mailto:${content.invite.email}`} onClick={close}>
                {content.invite.email}
              </a>
              <span>{content.invite.locations}</span>
            </div>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((value) => !value)}
            ref={toggleRef}
          >
            <span>{open ? t.close : t.menu}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
