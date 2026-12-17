"use client";

import { useEffect } from "react";
import { getContent, type Locale } from "../content";

const SITE = "https://karolznojkiewicz.pl";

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
      locale === "en" ? `${SITE}/en` : `${SITE}/`,
    );
  }
}

/** Locale comes from the route (`/` = pl, `/en` = en). */
export function useLocale(locale: Locale) {
  const content = getContent(locale);

  useEffect(() => {
    updateDocumentMeta(locale);
  }, [locale]);

  return { locale, content };
}
