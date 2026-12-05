import React, { useState } from "react";
import { Link } from "gatsby";

const links = [
  { href: "#o-mnie", key: "about" },
  { href: "#realizacje", key: "projects" },
  { href: "#stack", key: "stack" },
  { href: "#kontakt", key: "contact" },
];

export default function Nav({ content }) {
  const [open, setOpen] = useState(false);
  const { nav, hero } = content;

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2 focus:text-ink"
      >
        {nav.skip}
      </a>
      <div className="container-site flex items-center justify-between py-5">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-wide text-ink/80 transition hover:text-ink"
        >
          {hero.brand.split(" ")[0]}
          <span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm text-ink-muted transition hover:text-ink"
            >
              {nav[item.key]}
            </a>
          ))}
          <Link
            to={content.alternatePath}
            className="text-sm font-medium text-accent underline-offset-4 hover:underline"
            hrefLang={content.locale === "pl" ? "en" : "pl"}
            aria-label={nav.langAria}
          >
            {nav.langLabel}
          </Link>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <Link
            to={content.alternatePath}
            className="text-sm font-medium text-accent"
            aria-label={nav.langAria}
          >
            {nav.langLabel}
          </Link>
          <button
            type="button"
            className="rounded border border-line bg-surface/70 px-3 py-1.5 text-sm text-ink"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? nav.menuClose : nav.menuOpen}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="border-t border-line/80 bg-surface/95 px-5 py-4 backdrop-blur md:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-3">
            {links.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="block py-1 text-ink"
                  onClick={() => setOpen(false)}
                >
                  {nav[item.key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
