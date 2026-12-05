import {
  FormEvent,
  useCallback,
  useEffect,
  useState,
  type MouseEvent,
} from "react";
import { SCENE, getContent, type Locale } from "./content";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow arrow-diagonal" : "arrow"}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function readInitialLocale(): Locale {
  if (typeof window === "undefined") return "pl";
  const params = new URLSearchParams(window.location.search);
  if (params.get("lang") === "en") return "en";
  const stored = window.localStorage.getItem("locale");
  if (stored === "en" || stored === "pl") return stored;
  return "pl";
}

function updateDocumentMeta(locale: Locale) {
  const content = getContent(locale);
  document.documentElement.lang = locale;
  document.title = content.seo.title;

  const setMeta = (selector: string, attr: string, value: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', "content", content.seo.description);
  setMeta('meta[property="og:title"]', "content", content.seo.title);
  setMeta('meta[property="og:description"]', "content", content.seo.description);
  setMeta('meta[name="twitter:title"]', "content", content.seo.title);
  setMeta(
    'meta[name="twitter:description"]',
    "content",
    content.seo.description,
  );
  setMeta(
    'meta[property="og:locale"]',
    "content",
    locale === "pl" ? "pl_PL" : "en_GB",
  );

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute(
      "href",
      locale === "en"
        ? "https://karolznojkiewicz.pl/?lang=en"
        : "https://karolznojkiewicz.pl/",
    );
  }
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const t = getContent(locale);

  useEffect(() => {
    updateDocumentMeta(locale);
    window.localStorage.setItem("locale", locale);
    const url = new URL(window.location.href);
    if (locale === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", url);
  }, [locale]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll("[data-reveal]");

    if (reduced) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [locale]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const toggleLocale = () => {
    setLocale((prev) => (prev === "pl" ? "en" : "pl"));
    setMenuOpen(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(t.contact.mailSubject(name));
    const body = encodeURIComponent(t.contact.mailBody(message, email));
    window.location.href = `mailto:pomoc@karolznojkiewicz.pl?subject=${subject}&body=${body}`;
  };

  const onNavClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    // keep default hash navigation
    void event;
  };

  return (
    <main>
      <section className="hero" id="start">
        <header className="nav shell">
          <a className="monogram" href="#start" aria-label={t.nav.homeAria}>
            KZ<span>.</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? t.nav.close : t.nav.menu}</span>
            <i />
            <i />
          </button>
          <nav
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            id="main-nav"
          >
            <a href="#o-mnie" onClick={onNavClick}>
              {t.nav.about}
            </a>
            <a href="#realizacje" onClick={onNavClick}>
              {t.nav.projects}
            </a>
            <a href="#narzedzia" onClick={onNavClick}>
              {t.nav.tools}
            </a>
            <a href="#kontakt" onClick={onNavClick}>
              {t.nav.contact}
            </a>
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLocale}
              aria-label={t.nav.langAria}
              lang={locale === "pl" ? "en" : "pl"}
            >
              {t.nav.langLabel}
            </button>
          </nav>
        </header>

        <div className="hero-content shell">
          <p className="eyebrow" data-reveal>
            {t.hero.eyebrow}
          </p>
          <h1 data-reveal>
            {t.hero.firstName}
            <br />
            <span>{t.hero.lastName}</span>
          </h1>
          <div className="hero-bottom" data-reveal>
            <p className="lead">{t.hero.lead}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#realizacje">
                {t.hero.ctaPrimary} <Arrow diagonal />
              </a>
              <a className="button button-link" href="#kontakt">
                {t.hero.ctaSecondary} <Arrow />
              </a>
            </div>
          </div>
        </div>

        <a
          className="scroll-cue"
          href="#portret"
          aria-label={t.hero.scrollAria}
        >
          {t.hero.scroll}
          <i />
        </a>
      </section>

      <section className="portrait-section" id="portret">
        <div className="portrait-intro shell">
          <p className="section-kicker" data-reveal>
            {t.portrait.kicker}
          </p>
          <p className="portrait-statement" data-reveal>
            {t.portrait.statementBefore}
            <em>{t.portrait.statementEm}</em>,
            <br />
            {t.portrait.statementAfter}
          </p>
        </div>

        {/*
          CSS 3D photo-plane (Make match). Later GLB:
          set SCENE.useGlb = true and mount a R3F canvas here.
        */}
        <div className="portrait-stage" data-reveal>
          <div className="portrait-shadow" aria-hidden="true" />
          <div className="portrait-plane">
            {!SCENE.useGlb && (
              <img
                src={SCENE.portraitSrc}
                alt={t.portrait.imageAlt}
                width={1400}
                height={1750}
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
          <p className="portrait-caption" data-reveal>
            <span>{t.portrait.captionLine1}</span>
            <span>{t.portrait.captionLine2}</span>
          </p>
        </div>
      </section>

      <section className="about section shell" id="o-mnie">
        <div className="section-meta" data-reveal>
          <p className="section-kicker">{t.about.kicker}</p>
          <p style={{ whiteSpace: "pre-line" }}>{t.about.locations}</p>
        </div>
        <div className="about-copy" data-reveal>
          <h2>
            {t.about.titleLine1}
            <br />
            {t.about.titleBeforeEm}
            <em>{t.about.titleEm}</em>
            <br />
            {t.about.titleAfter}
          </h2>
          <div className="about-details">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
        </div>
      </section>

      <section className="projects section" id="realizacje">
        <div className="shell">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">{t.projects.kicker}</p>
            <h2>{t.projects.title}</h2>
          </div>
          <div className="project-list">
            {t.projects.items.map((project) => (
              <article className="project" data-reveal key={project.number}>
                <p className="project-number">{project.number}</p>
                <div className="project-title">
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-footer">
                  <p>{project.tags.join(" · ")}</p>
                  <div className="project-arrow" aria-hidden="true">
                    <Arrow diagonal />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tools section shell" id="narzedzia">
        <div className="section-meta" data-reveal>
          <p className="section-kicker">{t.tools.kicker}</p>
          <p style={{ whiteSpace: "pre-line" }}>{t.tools.side}</p>
        </div>
        <div className="tools-content" data-reveal>
          <h2>{t.tools.title}</h2>
          <ol>
            {t.tools.items.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact section" id="kontakt">
        <div className="shell">
          <div className="contact-head" data-reveal>
            <p className="section-kicker">{t.contact.kicker}</p>
            <h2>
              {t.contact.titleBefore.trim()}
              <br />
              <em>{t.contact.titleEm}</em>
            </h2>
          </div>
          <div className="contact-grid">
            <div className="contact-data" data-reveal>
              <p>{t.contact.lead}</p>
              <div>
                <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
                <a href={t.contact.phoneHref}>{t.contact.phone}</a>
                <p>{t.contact.locations}</p>
              </div>
            </div>
            <form className="contact-form" data-reveal onSubmit={onSubmit}>
              <label htmlFor="contact-name">
                <span>{t.contact.nameLabel}</span>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder={t.contact.namePlaceholder}
                />
              </label>
              <label htmlFor="contact-email">
                <span>{t.contact.emailLabel}</span>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder={t.contact.emailPlaceholder}
                />
              </label>
              <label htmlFor="contact-message">
                <span>{t.contact.messageLabel}</span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder={t.contact.messagePlaceholder}
                />
              </label>
              <button className="button button-primary" type="submit">
                {t.contact.submit} <Arrow diagonal />
              </button>
            </form>
          </div>
          <footer>
            <a className="monogram" href="#start">
              KZ<span>.</span>
            </a>
            <p>{t.footer.rights}</p>
            <a href="#start">{t.footer.top}</a>
          </footer>
        </div>
      </section>
    </main>
  );
}
