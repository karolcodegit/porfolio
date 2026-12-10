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
    headline: "Buduję rzeczy,\nktóre robią różnicę.",
    supporting: "Systemy. Automatyzacja. AI.",
    scroll: "Dalej",
    scrollAria: "Przewiń dalej",
    portraitAlt: "Portret Karola Znojkiewicza",
  },
  about: {
    anchor: "O mnie",
    scenes: [
      {
        id: "problem",
        step: "01",
        label: "Problem",
        headline: "Najpierw widać tarcie.",
        detail:
          "Zaczynam od miejsca, w którym proces się zacina — zanim pojawi się pomysł na narzędzie.",
      },
      {
        id: "understanding",
        step: "02",
        label: "Zrozumienie",
        headline: "Szukam przyczyny, nie objawu.",
        detail:
          "Zanim dodam funkcję, pytam, skąd bierze się tarcie. Mapuję ścieżkę, nie domysł.",
      },
      {
        id: "system",
        step: "03",
        label: "System",
        headline: "Buduję strukturę, która niesie pracę.",
        detail:
          "Zamiast kolejnego obejścia — czytelny układ wejść, rdzenia i wyjść.",
      },
      {
        id: "automation",
        step: "04",
        label: "Automatyzacja",
        headline: "Powtarzalna praca ma zniknąć.",
        detail:
          "Automatyzacja, której nikt nie musi zauważać — ręczne pętle schodzą z drogi.",
      },
      {
        id: "ai",
        step: "05",
        label: "AI",
        headline: "AI tylko tam, gdzie realnie oszczędza czas.",
        detail:
          "Sprawdzam zastosowania w praktyce. Eksperyment zamiast marketingowej roadmapy.",
      },
      {
        id: "result",
        step: "06",
        label: "Wynik",
        headline: "Kiedy działa dobrze, przestajesz o nim myśleć.",
        detail:
          "Skutek procesu: ekosystem CEEA, Bug Reporter i małe narzędzia, które odciążają pracę.",
      },
    ],
  },
  ceeaChapter: {
    eyebrow: "CEEA · PROJEKT 01",
    product: "Cyfrowy ekosystem CEEA",
    ecosystemLinkLabel: "Zobacz ekosystem w 3D",
    ecosystemLinkHref: "/ceea-ecosystem",
    openProjectLabel: "Otwórz projekt",
    finalLinksLabel: "Eksploruj ekosystem",
    journeySteps: [
      "Odkrycie",
      "Zapis",
      "Dostęp",
      "Portal",
      "Materiały",
      "Certyfikat",
    ],
    courseCards: ["Kurs specjalistyczny", "Sesja kliniczna", "Moduł szkoleniowy"],
    nodes: {
      courses: "Kursy",
      participants: "Uczestnicy",
      materials: "Materiały",
      certificates: "Certyfikaty",
      administration: "Administracja",
      access: "Dostęp",
    },
    scenes: [
      {
        id: "ecosystem",
        step: "01",
        label: "Ekosystem",
        headline: "Jeden system. Wiele połączonych części.",
        detail:
          "Kursy, uczestnicy, materiały, certyfikaty, administracja i dostęp — węzły jednego ekosystemu.",
      },
      {
        id: "flow",
        step: "02",
        label: "Przepływ",
        headline: "Informacja przemieszcza się między węzłami.",
        detail:
          "Zapis, materiały i decyzje nie stoją w osobnych silosach — płyną po połączeniach systemu.",
      },
      {
        id: "discover",
        step: "03",
        label: "Odkrycie",
        headline: "Uczestnik znajduje kurs.",
        detail:
          "Na publicznej stronie przegląda ofertę i wybiera szkolenie, które chce odbyć.",
        ctaLabel: "Odwiedź CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "register",
        step: "04",
        label: "Zapis",
        headline: "Zapis łączy osobę z kursem.",
        detail:
          "Rejestracja otwiera drogę do udziału — ten sam ekosystem przyjmuje zgłoszenie.",
        ctaLabel: "Odwiedź CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "access",
        step: "05",
        label: "Dostęp",
        headline: "Dostęp otwiera portal uczestnika.",
        detail:
          "Po potwierdzeniu uczestnik otrzymuje wejście do swojej przestrzeni w systemie.",
        ctaLabel: "Odwiedź CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
        ctaLabel2: "Otwórz portal uczestnika",
        ctaHref2: "https://panel.ceea.org.pl",
      },
      {
        id: "portal",
        step: "06",
        label: "Portal",
        headline: "Wejście do przestrzeni uczestnika.",
        detail:
          "Portal to miejsce, w którym widać przypisane kursy i dalszą ścieżkę udziału.",
        ctaLabel: "Otwórz portal uczestnika",
        ctaHref: "https://panel.ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "materials",
        step: "07",
        label: "Materiały",
        headline: "Materiały są przy kursie.",
        detail:
          "PDF, wideo i prezentacje czekają w tym samym systemie — bez szukania poza ścieżką.",
        ctaLabel: "Otwórz portal uczestnika",
        ctaHref: "https://panel.ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "certificate",
        step: "08",
        label: "Certyfikat",
        headline: "Certyfikat zamyka ścieżkę udziału.",
        detail:
          "Po ukończeniu kursu certyfikat pojawia się w ekosystemie obok materiałów i zapisu.",
        ctaLabel: "Otwórz portal uczestnika",
        ctaHref: "https://panel.ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "admin",
        step: "09",
        label: "Administracja",
        headline: "Administrator widzi cały przebieg.",
        detail:
          "Kursy, uczestnicy, dostęp, materiały i certyfikaty — jeden widok zaplecza dla organizatorów.",
        ctaLabel: "Otwórz panel admina",
        ctaHref: "https://panel.ceea.org.pl/ceea-poznan-admin",
        ctaExternal: true,
      },
      {
        id: "unite",
        step: "10",
        label: "Razem",
        headline: "Ekosystem składa się na nowo.",
        detail:
          "Ścieżka uczestnika i widok administratora wracają do tej samej mapy systemu.",
        ctaLabel: "Zobacz ekosystem w 3D",
        ctaHref: "/ceea-ecosystem",
        ctaExternal: false,
      },
    ],
  },
  rooms: {
    anchor: "Projekty",
    items: [
      {
        id: "bug",
        kind: "bug",
        product: "Bug Reporter",
        scenes: [
          {
            id: "bug-id",
            kind: "identity",
            title: "Bug Reporter",
            detail: "Niezależne narzędzie do zgłaszania błędów na stronach.",
            visualLabels: ["Strona", "Błąd", "Bug Reporter"],
            heroFrame: true,
          },
          {
            id: "bug-report",
            kind: "feature",
            title: "Zgłaszanie błędów poza głównym serwisem.",
            detail: "Osobne narzędzie pozwala zgłosić problem znaleziony na stronie.",
            visualLabels: ["Strona", "Zgłoszenie błędu"],
            heroFrame: true,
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
            detail: "Moje eksperymenty i rzeczywiste rozwiązania automatyzujące pracę.",
            visualLabels: ["AI", "Automatyzacja"],
            heroFrame: true,
          },
          {
            id: "ai-experiments",
            kind: "feature",
            title: "Eksperymenty w prawdziwych procesach.",
            detail: "Sprawdzam zastosowania AI i automatyzacji w praktyce.",
            visualLabels: ["AI", "Proces", "Eksperyment"],
            heroFrame: true,
          },
          {
            id: "ai-automation",
            kind: "feature2",
            title: "Mniej powtarzalnej pracy.",
            detail: "Pokazuję rozwiązania i próby, które faktycznie realizuję.",
            visualLabels: ["Powtarzalne zadanie", "Automatyzacja"],
            heroFrame: true,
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
