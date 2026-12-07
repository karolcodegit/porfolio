import type { Content } from "./types";

export const pl: Content = {
  locale: "pl",
  seo: {
    title: "Karol Znojkiewicz — Systemy, automatyzacja i AI",
    description:
      "Buduję systemy, automatyzacje i rozwiązania cyfrowe, które upraszczają pracę.",
  },
  nav: {
    homeAria: "Karol — początek",
    home: "Start",
    about: "O mnie",
    projects: "Projekty",
    thoughts: "Myśli",
    contact: "Kontakt",
    menu: "Menu",
    close: "Zamknij",
    langLabel: "EN",
    langAria: "Switch to English",
  },
  hero: {
    name: "Karol Znojkiewicz",
    headline: "Buduję rzeczy, które robią różnicę.",
    supporting: "Systemy. Automatyzacja. Technologia.",
    scroll: "Dalej",
    scrollAria: "Przewiń dalej",
    portraitAlt: "Portret Karola Znojkiewicza",
  },
  about: {
    anchor: "O mnie",
    headline: "Wierzę, że technologia powinna upraszczać.",
    paragraphs: [
      "Projektuję systemy, automatyzacje i nowe rozwiązania technologiczne — od pomysłu do działającego produktu.",
      "Chodzi o to, żeby praca była prostsza, a ludzie mogli skupić się na tym, co ważne.",
    ],
  },
  rooms: {
    anchor: "Projekty",
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Digital Ecosystem",
        scenes: [
          {
            id: "ceea-id",
            kind: "identity",
            title: "CEEA Digital Ecosystem",
            heroFrame: true,
          },
          {
            id: "ceea-reveal",
            kind: "reveal",
            title: "Jeden ekosystem. Wiele możliwości.",
            heroFrame: true,
          },
          {
            id: "ceea-web",
            kind: "feature",
            title: "Publiczna strona. Punkt wejścia.",
            heroFrame: true,
          },
          {
            id: "ceea-panels",
            kind: "feature2",
            title: "Panel operacyjny i administracyjny.",
            heroFrame: true,
          },
          {
            id: "ceea-end",
            kind: "statement",
            title: "Jedna spójna całość.",
          },
        ],
      },
      {
        id: "bug",
        kind: "bug",
        product: "Bug Reporter",
        scenes: [
          {
            id: "bug-id",
            kind: "identity",
            title: "Bug Reporter",
            heroFrame: true,
          },
          {
            id: "bug-reveal",
            kind: "reveal",
            title: "Każdy problem zasługuje na uwagę.",
            heroFrame: true,
          },
          {
            id: "bug-f1",
            kind: "feature",
            title: "Niezależne zgłaszanie błędów na stronie.",
            heroFrame: true,
          },
          {
            id: "bug-end",
            kind: "statement",
            title: "Sygnał wraca do produktu.",
          },
        ],
      },
      {
        id: "ai",
        kind: "ai",
        product: "AI & Automation",
        scenes: [
          {
            id: "ai-id",
            kind: "identity",
            title: "AI & Automation",
            heroFrame: true,
          },
          {
            id: "ai-reveal",
            kind: "reveal",
            title: "Mniej powtarzalnej pracy. Więcej możliwości.",
            heroFrame: true,
          },
          {
            id: "ai-f1",
            kind: "feature",
            title: "Prawdziwe eksperymenty w procesie.",
            heroFrame: true,
          },
          {
            id: "ai-end",
            kind: "statement",
            title: "Tam, gdzie AI realnie oszczędza czas.",
          },
        ],
      },
    ],
  },
  thoughts: {
    anchor: "Myśli",
    items: [
      {
        id: "t1",
        text: "Najlepsza automatyzacja to ta, której nikt nie zauważa.",
      },
      {
        id: "t2",
        text: "Zanim dodam funkcję, pytam, skąd bierze się tarcie.",
      },
      {
        id: "t3",
        text: "Wolę nieudany eksperyment niż idealny slajd.",
      },
      {
        id: "t4",
        text: "Najpierw problem człowieka — potem technologia.",
      },
      {
        id: "t5",
        text: "Kiedy system działa dobrze,\nprzestajesz o nim myśleć.",
      },
    ],
  },
  now: {
    anchor: "Teraz",
    title: "Nad czym pracuję",
    lead: "",
    notes: [
      {
        id: "n1",
        text: "→ ulepszam systemy CEEA",
      },
      {
        id: "n2",
        text: "→ sprawdzam, gdzie AI faktycznie oszczędza czas",
      },
      {
        id: "n3",
        text: "→ buduję małe narzędzia i eksperymenty",
      },
    ],
  },
  invite: {
    anchor: "Kontakt",
    statement: "Masz coś na myśli?\nPorozmawiajmy.",
    lead: "Kilka szczerych zdań wystarczy. Odpowiem jak człowiek.",
    email: "karol@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    nameLabel: "Imię",
    namePlaceholder: "Jak mam do Ciebie mówić?",
    emailLabel: "E-mail",
    emailPlaceholder: "twoj@email.pl",
    messageLabel: "Wiadomość",
    messagePlaceholder: "Nad czym pracujesz?",
    submit: "Wyślij",
    mailSubject: (name) => `Wiadomość od ${name}`,
    mailBody: (message, email) => `${message}\n\nE-mail zwrotny: ${email}`,
  },
  footer: {
    rights: "© 2026 Karol Znojkiewicz",
    top: "Wróć do góry ↑",
  },
};
