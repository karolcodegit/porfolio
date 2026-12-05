import type { Content } from "./types";

export const pl: Content = {
  locale: "pl",
  seo: {
    title: "Karol Znojkiewicz — Edukacja, technologia i doświadczenia",
    description:
      "Założyciel CEEA. Developer, designer, AI builder. Tworzę edukację, technologię i zapamiętywalne doświadczenia cyfrowe. Poznań i Almere.",
  },
  nav: {
    homeAria: "Karol Znojkiewicz — strona główna",
    journey: "Droga",
    projects: "Prace",
    contact: "Kontakt",
    menu: "Menu",
    close: "Zamknij",
    langLabel: "EN",
    langAria: "Switch to English",
  },
  hero: {
    name: "Karol Znojkiewicz",
    headline: "Building education, technology and experiences.",
    keywords: [
      "Developer",
      "Founder",
      "Designer",
      "Educator",
      "AI Builder",
    ],
    roles: [
      "Founder of CEEA.",
      "Developer.",
      "Designer.",
      "AI Builder.",
    ],
    scroll: "Przewiń, by wejść",
    scrollAria: "Przewiń, aby rozpocząć doświadczenie",
    portraitAlt: "Portret Karola Znojkiewicza",
  },
  story: {
    kicker: "Wątek",
    beats: [
      {
        id: "clarity",
        lines: ["Jasność zamiast szumu.", "Systemy, które wydają się oczywiste."],
      },
      {
        id: "craft",
        lines: ["Rzemiosło w detalach.", "Szybkość bez kompromisów."],
      },
      {
        id: "people",
        lines: ["Dla ludzi,", "nie tylko dla ekranów."],
      },
    ],
  },
  journey: {
    kicker: "Rozdziały",
    title: "Rozdziały,",
    subtitle: "nie CV.",
    beats: [
      {
        label: "Założenie",
        title: "CEEA",
        detail:
          "Marka edukacyjna z ciężarem — wydarzenia, społeczność i cyfrowa obecność, która niesie salę.",
      },
      {
        label: "Produkt",
        title: "Bezpieczny dostęp",
        detail:
          "Autentykacja spokojna. Złożoność złożona w interfejs, któremu ufa się bez myślenia.",
      },
      {
        label: "Doświadczenie",
        title: "Przestrzeń uczestnika",
        detail:
          "Magic-link, który usuwa tarcie z żywych wydarzeń — bez haseł, bez ceremonii.",
      },
      {
        label: "Teraz",
        title: "AI + systemy",
        detail:
          "Narzędzia generatywne z rozważnymi systemami wizualnymi i wydajnością, która zostaje niewidoczna.",
      },
    ],
  },
  projects: {
    kicker: "Prace",
    title: "Prace, które trzymają światło",
    hoverHint: "Rusz, by odkryć",
    items: [
      {
        number: "01",
        title: "CEEA Poznań",
        type: "Serwis konferencyjny",
        year: "Trwa",
        description:
          "Czytelny serwis wydarzenia, który porządkuje rozbudowany program i pomaga uczestnikom szybko dotrzeć do najważniejszych informacji.",
        tags: ["React", "Gatsby", "GraphQL"],
      },
      {
        number: "02",
        title: "Panel Admina TOTP",
        type: "Aplikacja webowa",
        year: "2024",
        description:
          "Bezpieczne narzędzie do zarządzania dostępem. Złożony proces techniczny przełożony na spokojny, zrozumiały interfejs.",
        tags: ["React", "TOTP", "REST API"],
      },
      {
        number: "03",
        title: "Panel Uczestnika",
        type: "Platforma wydarzenia",
        year: "2024",
        description:
          "Wygodna przestrzeń uczestnika z logowaniem magic link — bez haseł, zbędnych kroków i tarcia po drodze.",
        tags: ["Magic link", "React", "UX"],
      },
    ],
  },
  contact: {
    statement: "Let's build something memorable.",
    lead: "Kilka słów o pomyśle wystarczy. Odpowiedź konkretna — zwykle w ciągu jednego dnia roboczego.",
    email: "pomoc@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    nameLabel: "Imię",
    namePlaceholder: "Jak masz na imię?",
    emailLabel: "E-mail",
    emailPlaceholder: "twoj@email.pl",
    messageLabel: "Wiadomość",
    messagePlaceholder: "Opowiedz krótko o swoim projekcie...",
    submit: "Wyślij wiadomość",
    mailSubject: (name) => `Wiadomość od ${name}`,
    mailBody: (message, email) => `${message}\n\nE-mail zwrotny: ${email}`,
  },
  footer: {
    rights: `© ${new Date().getFullYear()} Karol Znojkiewicz`,
    top: "Wróć do światła ↑",
  },
};
