'use client';

import { useEffect, useState } from "react";
import { getContent, type Locale } from "../content";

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

export function useLocale() {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const content = getContent(locale);

  useEffect(() => {
    updateDocumentMeta(locale);
    window.localStorage.setItem("locale", locale);
    const url = new URL(window.location.href);
    if (locale === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", url);
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === "pl" ? "en" : "pl"));
  };

  return { locale, content, setLocale, toggleLocale };
}
