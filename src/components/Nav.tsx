import { useEffect, useState } from "react";
import type { Content } from "../content";

type Props = {
  content: Content;
  onToggleLocale: () => void;
};

export function Nav({ content, onToggleLocale }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = content.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
    <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="site-nav-inner">
        <a className="monogram" href="#start" aria-label={t.homeAria} onClick={close}>
          KZ<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? t.close : t.menu}</span>
          <i />
          <i />
        </button>

        <nav className={open ? "nav-links is-open" : "nav-links"} id="main-nav">
          <a href="#journey" onClick={close}>
            {t.journey}
          </a>
          <a href="#work" onClick={close}>
            {t.projects}
          </a>
          <a href="#contact" onClick={close}>
            {t.contact}
          </a>
          <button
            type="button"
            className="lang-toggle"
            onClick={() => {
              onToggleLocale();
              close();
            }}
            aria-label={t.langAria}
            lang={content.locale === "pl" ? "en" : "pl"}
          >
            {t.langLabel}
          </button>
        </nav>
      </div>
    </header>
  );
}
