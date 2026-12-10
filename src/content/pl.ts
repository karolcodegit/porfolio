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
    eyebrow: "CEEA · SYSTEM WDROŻONY",
    product: "Cyfrowy ekosystem CEEA",
    headline: "Cała ścieżka szkolenia. Jeden połączony system.",
    summary:
      "CEEA łączy publiczną ofertę kursów, zapisy, płatności, dokumenty, materiały i administrację. Zamiast osobnych narzędzi dla każdego etapu — jeden proces dla kursanta i organizatora.",
    statusLabel: "Status",
    status: "Działa i jest rozwijany",
    audienceLabel: "Dla kogo",
    audience: "Kursanci i organizatorzy szkoleń medycznych",
    roleLabel: "Moja rola",
    role: "Rozwój, integracje i utrzymanie systemu",
    publicLinkLabel: "Odwiedź ceea.org.pl",
    publicLinkHref: "https://ceea.org.pl",
    ecosystemLinkLabel: "Zobacz ekosystem w 3D",
    ecosystemLinkHref: "/ceea-ecosystem",
    visuals: {
      publicSite: "Strona publiczna",
      publicSiteDetail: "Oferta kursów i zapisy",
      participantPortal: "Panel uczestnika",
      participantPortalDetail: "Materiały, faktury i certyfikaty",
      administration: "Panel administratora",
      administrationDetail: "Płatności i obsługa organizacji",
      journeySteps: ["Wybór kursu", "Zgłoszenie", "Płatność", "Dostęp"],
      participantAreas: ["Moje kursy", "Materiały", "Faktury", "Certyfikaty"],
      adminAreas: ["Kursy", "Uczestnicy", "Płatności", "Faktury", "Treści", "Komunikacja"],
    },
    scenes: [
      {
        id: "journey",
        label: "Ścieżka kursanta",
        headline: "Od znalezienia kursu do dostępu bez zmiany kontekstu.",
        detail:
          "Publiczna strona nie jest osobną witryną obok panelu. To początek tego samego procesu: kursant poznaje ofertę, wysyła zgłoszenie i przechodzi przez kolejne etapy w ramach jednego ekosystemu.",
        capabilities: ["Oferta i szczegóły szkoleń", "Rejestracja uczestnika", "Powiązanie zapisu z dalszą obsługą"],
      },
      {
        id: "participant",
        label: "Panel uczestnika",
        headline: "Wszystko po stronie kursanta. Bez szukania w skrzynce.",
        detail:
          "Po zalogowaniu uczestnik ma jedną przestrzeń dla swoich kursów i dokumentów. Materiały, faktury oraz certyfikaty są przypisane do jego udziału, zamiast funkcjonować jako rozproszone pliki i wiadomości.",
        capabilities: ["Dostęp do przypisanych kursów", "Materiały w jednym miejscu", "Faktury i certyfikaty na koncie"],
      },
      {
        id: "admin",
        label: "Zaplecze organizacji",
        headline: "Administrator widzi operacje, nie tylko listę zapisów.",
        detail:
          "Zaawansowany panel łączy obsługę kursów, uczestników, płatności, faktur i treści strony. To narzędzie do codziennego prowadzenia CEEA — od publikacji oferty po rozliczenie i obsługę uczestnika.",
        capabilities: ["Zarządzanie ofertą i uczestnikami", "Obsługa płatności i faktur", "Aktualizacja treści i komunikacja"],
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
            eyebrow: "BUG REPORTER · EKSPERYMENT WŁASNY",
            title: "Zgłoszenie problemu zamiast poszukiwania go w wiadomościach.",
            detail:
              "Osobne narzędzie do zgłaszania błędów i uwag do stron. Projekt jest w fazie testów — sprawdzam, jak skrócić drogę od zauważenia problemu do zrozumiałego zgłoszenia.",
            capabilities: ["Dla osób testujących i opiekunów stron", "Wersja testowa", "Rozwijany niezależnie od zgłaszanego serwisu"],
            visualLabels: ["Strona", "Problem", "Zgłoszenie"],
          },
          {
            id: "bug-report",
            kind: "feature",
            eyebrow: "Testowane założenie",
            title: "Mniej „coś nie działa”. Więcej konkretu.",
            detail:
              "Najważniejsze jest dla mnie uporządkowanie opisu problemu i miejsca, którego dotyczy. Dobre zgłoszenie powinno dawać punkt wyjścia do analizy, a nie rozpoczynać długą wymianę pytań.",
            capabilities: ["Opis zauważonego problemu", "Wskazanie miejsca na stronie", "Testy użyteczności przed rozbudową"],
            visualLabels: ["Zauważony", "Opisany", "Do analizy"],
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
