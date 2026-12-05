"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Content } from "../content";

type Props = {
  content: Content;
};

export function Nav({ content }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = content.nav;
  const otherLocaleHref = content.locale === "pl" ? "/en" : "/";
  const otherLocale = content.locale === "pl" ? "en" : "pl";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`site-nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <div className="site-nav-inner">
        <a
          className="monogram"
          href="#start"
          aria-label={t.homeAria}
          onClick={close}
        >
          KZ
        </a>

        <div className="nav-rail">
          <nav
            className={open ? "nav-links is-open" : "nav-links"}
            id="main-nav"
          >
            <a href="#thoughts" onClick={close} data-index="01">
              {t.thoughts}
            </a>
            <a href="#memories" onClick={close} data-index="02">
              {t.memories}
            </a>
            <a href="#invite" onClick={close} data-index="03">
              {t.invite}
            </a>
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
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? t.close : t.menu}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
