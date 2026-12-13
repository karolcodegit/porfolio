"use client";

import { useEffect, useState } from "react";
import {
  buildEmailSignatureHtml,
  signaturePlainText,
  type SignatureLocale,
} from "../email-signature/html";

type Props = {
  locale: SignatureLocale;
};

const SITE = "https://karolznojkiewicz.pl";

const ui = {
  pl: {
    kicker: "Stopka e-mail",
    title: "Ten sam wizerunek. Każda skrzynka.",
    lead: "Portret bez tła, znak KZ czarny na jasnym i biały na ciemnym, układ czytelny w Gmailu, Apple Mail i Outlooku.",
    light: "Jasny motyw",
    dark: "Ciemny motyw",
    copyHtml: "Kopiuj stopkę HTML",
    copied: "Skopiowano — wklej w ustawieniach podpisu",
    copyFail: "Nie udało się skopiować. Zaznacz podgląd i skopiuj ręcznie.",
    download: "Pobierz HTML",
    install: "Jak wkleić",
    gmail: "Gmail",
    gmailSteps: "Ustawienia → Wszystkie ustawienia → Ogólne → Podpis. Wklej (Ctrl/⌘ + V). Nie wklejaj jako zwykły tekst.",
    apple: "Apple Mail",
    appleSteps: "Ustawienia → Podpisy. Nowy podpis, odznacz „Zawsze dopasowuj do mojej czcionki domyślnej”, wklej.",
    outlook: "Outlook (komputer)",
    outlookSteps: "Nowy Outlook: Ustawienia → Konta → Podpisy. Wklej HTML. Wyłącz „Zawsze używaj mojej domyślnej czcionki” — inaczej Outlook pogrubi tekst i podkreśli linki.",
    outlookMobile: "Outlook na telefonie",
    outlookMobileSteps: "Nie twórz osobnego podpisu w aplikacji — nadpisze HTML zwykłym tekstem. Zostaw podpis z konta (ten z komputera). iOS: Ustawienia → Konto → Podpis → użyj podpisu konta. Android: Ustawienia → Poczta → Podpis → wyłącz lokalny podpis. W wiadomości: pobierz obrazy / „Zawsze pobieraj obrazy”.",
    note: "Po zmianie stopki skopiuj ją ponownie. Zdjęcia ładują się z karolznojkiewicz.pl, więc na telefonie widać je dopiero po publikacji strony.",
    home: "Wróć na stronę",
  },
  en: {
    kicker: "Email signature",
    title: "The same likeness. Every inbox.",
    lead: "A cut-out portrait, KZ black on light and white on dark, readable in Gmail, Apple Mail and Outlook.",
    light: "Light theme",
    dark: "Dark theme",
    copyHtml: "Copy HTML signature",
    copied: "Copied — paste it in your signature settings",
    copyFail: "Could not copy. Select the preview and copy it manually.",
    download: "Download HTML",
    install: "How to paste",
    gmail: "Gmail",
    gmailSteps: "Settings → See all settings → General → Signature. Paste (Ctrl/⌘ + V). Do not paste as plain text.",
    apple: "Apple Mail",
    appleSteps: "Settings → Signatures. New signature, uncheck “Always match my default font”, then paste.",
    outlook: "Outlook (desktop)",
    outlookSteps: "New Outlook: Settings → Accounts → Signatures. Paste the HTML. Turn off “Always use my default font” or Outlook bolds the type and underlines the links.",
    outlookMobile: "Outlook on phone",
    outlookMobileSteps: "Do not create a separate signature in the app — it replaces the HTML with plain text. Keep the account signature from desktop. iOS: Settings → Account → Signature → use the account signature. Android: Settings → Mail → Signature → turn off the local signature. In a message: download images / Always download images.",
    note: "Copy the signature again after this update. Images load from karolznojkiewicz.pl, so they appear on the phone only after the site is published.",
    home: "Back to the site",
  },
} as const;

function frameDoc(html: string, scheme: "light" | "dark") {
  const bg = scheme === "dark" ? "#0c111b" : "#f6f3ec";
  return `<!DOCTYPE html><html style="color-scheme:${scheme};overflow:hidden;"><head><meta charset="utf-8"><meta name="color-scheme" content="${scheme}"><meta name="supported-color-schemes" content="${scheme}"></head><body style="margin:0;padding:22px 18px;background:${bg};color-scheme:${scheme};overflow:hidden;">${html}</body></html>`;
}

export function EmailSignatureStudio({ locale }: Props) {
  const t = ui[locale];
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);
  const pasteHtml = buildEmailSignatureHtml(locale, { theme: "auto", baseUrl: SITE });
  const lightHtml = buildEmailSignatureHtml(locale, { theme: "light", baseUrl: origin });
  const darkHtml = buildEmailSignatureHtml(locale, { theme: "dark", baseUrl: origin });
  const homeHref = locale === "en" ? "/en" : "/";

  const copySignature = async () => {
    try {
      const blobHtml = new Blob([pasteHtml], { type: "text/html" });
      const blobText = new Blob([signaturePlainText[locale]], { type: "text/plain" });
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": blobHtml,
          "text/plain": blobText,
        }),
      ]);
      setStatus("copied");
    } catch {
      try {
        await navigator.clipboard.writeText(pasteHtml);
        setStatus("copied");
      } catch {
        setStatus("error");
      }
    }
    window.setTimeout(() => setStatus("idle"), 3200);
  };

  const download = () => {
    const blob = new Blob(
      [`<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>${pasteHtml}</body></html>`],
      { type: "text/html" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = locale === "en" ? "karol-znojkiewicz-signature.html" : "karol-znojkiewicz-stopka.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="email-studio">
      <div className="email-studio-inner">
        <p className="email-studio-kicker">{t.kicker}</p>
        <h1 className="email-studio-title">{t.title}</h1>
        <p className="email-studio-lead">{t.lead}</p>

        <div className="email-studio-actions">
          <button type="button" className="email-studio-btn" onClick={copySignature}>
            {status === "copied" ? t.copied : t.copyHtml}
          </button>
          <button type="button" className="email-studio-btn email-studio-btn--ghost" onClick={download}>
            {t.download}
          </button>
        </div>
        {status === "error" ? <p className="email-studio-error">{t.copyFail}</p> : null}

        <div className="email-studio-grid">
          <figure className="email-studio-card">
            <figcaption>{t.light}</figcaption>
            {origin ? (
              <iframe
                title={t.light}
                className="email-studio-frame"
                srcDoc={frameDoc(lightHtml, "light")}
              />
            ) : (
              <div className="email-studio-frame" />
            )}
          </figure>
          <figure className="email-studio-card email-studio-card--dark">
            <figcaption>{t.dark}</figcaption>
            {origin ? (
              <iframe
                title={t.dark}
                className="email-studio-frame"
                srcDoc={frameDoc(darkHtml, "dark")}
              />
            ) : (
              <div className="email-studio-frame" />
            )}
          </figure>
        </div>

        <section className="email-studio-install">
          <h2>{t.install}</h2>
          <dl>
            <dt>{t.gmail}</dt>
            <dd>{t.gmailSteps}</dd>
            <dt>{t.apple}</dt>
            <dd>{t.appleSteps}</dd>
            <dt>{t.outlook}</dt>
            <dd>{t.outlookSteps}</dd>
            <dt>{t.outlookMobile}</dt>
            <dd>{t.outlookMobileSteps}</dd>
          </dl>
          <p className="email-studio-note">{t.note}</p>
        </section>

        <a className="email-studio-home" href={homeHref}>
          {t.home}
        </a>
      </div>
    </main>
  );
}
