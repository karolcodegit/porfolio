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
            eyebrow: "CEEA · PROJEKT 01",
            title: "Cyfrowy ekosystem CEEA.",
            detail: "Strona główna przyciąga na kurs, panel kursanta wspiera udział, a panel administratora obsługuje zaplecze.",
            visualLabels: ["Strona główna", "Panel kursanta", "Panel administratora"],
            visualMode: "ceea-object",
            ctaLabel: "Zobacz ekosystem w 3D",
            ctaHref: "/ceea-ecosystem",
          },
          {
            id: "ceea-web",
            kind: "feature",
            title: "Strona główna — od poznania kursu do zapisu.",
            detail: "Publiczny serwis pomaga znaleźć szkolenie i sprawdzić, jak wziąć w nim udział.",
            capabilities: ["Oferta i terminy kursów", "Program i informacje o szkoleniu", "Zapisy, książki, FAQ i kontakt"],
            visualLabels: ["Strona główna"],
            visualSrc: "/projects/ceea/course-neurology.webp",
            visualAlt: "Publiczna strona CEEA — kurs i zapis",
          },
          {
            id: "ceea-participant",
            kind: "feature2",
            title: "Panel kursanta — wszystko do udziału w kursie.",
            detail: "Po zalogowaniu uczestnik widzi kursy potwierdzone przez organizatora.",
            capabilities: ["Lista przypisanych kursów", "Materiały: PDF, wideo i prezentacje", "Otwieranie lub pobieranie plików", "Certyfikat po ukończeniu kursu"],
            visualLabels: ["Panel kursanta"],
            visualSrc: "/projects/ceea/participant-portal.webp",
            visualAlt: "Panel kursanta CEEA",
          },
          {
            id: "ceea-admin",
            kind: "experience",
            title: "Panel administratora — pełna obsługa kursów.",
            detail: "Zespół CEEA zarządza kursem, materiałami i uczestnikami z jednego zaplecza.",
            capabilities: ["Tworzenie i edycja kursów; statusy aktywne i archiwalne", "Materiały i listy uczestników", "Płatności, faktury, książki i pracownicy", "Maile, sponsorzy, FAQ, administratorzy, media i zasoby"],
            visualLabels: ["Panel administratora"],
            visualSrc: "/projects/ceea/admin-panel.webp",
            visualAlt: "Panel administratora CEEA",
            ctaLabel: "Zobacz ekosystem w 3D",
            ctaHref: "/ceea-ecosystem",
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
