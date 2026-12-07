import type { Content } from "./types";

export const pl: Content = {
  locale: "pl",
  seo: {
    title: "Karol Znojkiewicz — systemy, automatyzacja, AI",
    description:
      "Buduję systemy, automatyzacje i rozwiązania AI dla edukacji. Panele CEEA, dostęp, eksperymenty — Poznań i Almere.",
  },
  nav: {
    homeAria: "Karol — początek",
    thoughts: "Myśli",
    rooms: "Pokoje",
    invite: "Napisz",
    menu: "Menu",
    close: "Zamknij",
    langLabel: "EN",
    langAria: "Switch to English",
  },
  hero: {
    name: "Karol Znojkiewicz",
    sentence:
      "Buduję systemy, automatyzacje i rozwiązania AI dla edukacji.\n\nNajczęściej tam, gdzie ktoś mówi:\n'to da się zrobić lepiej'.",
    scroll: "Dalej",
    scrollAria: "Przewiń, aby poznać, jak myślę i co zbudowałem",
    portraitAlt: "Portret Karola Znojkiewicza",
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
  thesis: {
    text: "Nie buduję technologii dla technologii. Buduję systemy, które pomagają ludziom skupić się na tym, co ważne.",
  },
  rooms: {
    anchor: "Pokoje",
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Platform",
        scenes: [
          {
            id: "ceea-id",
            kind: "identity",
            title: "CEEA Platform",
            body: "Panel operacyjny Uniwersytetu Otwartego.",
            heroFrame: true,
          },
          {
            id: "ceea-reveal",
            kind: "reveal",
            title: "Jeden system. Całe wydarzenie.",
            body: "Od zapisów po dostęp — w jednym miejscu.",
            heroFrame: true,
          },
          {
            id: "ceea-f1",
            kind: "feature",
            title: "Spokojny punkt wejścia.",
            body: "Zespół zaczyna dzień w jednym panelu, nie w pięciu kartach.",
            heroFrame: true,
          },
          {
            id: "ceea-f2",
            kind: "feature2",
            title: "Wydarzenia, dostęp, społeczność.",
            body: "Operacje, które kiedyś żyły osobno, spotykają się tutaj.",
            heroFrame: true,
          },
          {
            id: "ceea-ux",
            kind: "experience",
            title: "Praca bez przełączania narzędzi.",
            body: "Mniej skakania. Więcej prowadzenia wydarzenia.",
            heroFrame: true,
          },
          {
            id: "ceea-out",
            kind: "outcome",
            title: "Kolejne wydarzenie z jednego systemu.",
            heroFrame: true,
          },
          {
            id: "ceea-end",
            kind: "statement",
            title: "System znika. Zostaje praca.",
          },
        ],
      },
      {
        id: "participant",
        kind: "participant",
        product: "Participant Space",
        scenes: [
          {
            id: "ps-id",
            kind: "identity",
            title: "Participant Space",
            body: "Przestrzeń, w której uczestnik po prostu wchodzi.",
            heroFrame: true,
          },
          {
            id: "ps-reveal",
            kind: "reveal",
            title: "Wejście bez zgadywania.",
            body: "Drzwi są oczywiste. Zamki zostają w systemie.",
            heroFrame: true,
          },
          {
            id: "ps-f1",
            kind: "feature",
            title: "Zaufany dostęp.",
            body: "Magic-link i bezpieczne wejście — bez instrukcji awaryjnej.",
            heroFrame: true,
          },
          {
            id: "ps-f2",
            kind: "feature2",
            title: "Udział od pierwszego ekranu.",
            body: "Dołączasz i jesteś w środku — nie w kolejce do logowania.",
            heroFrame: true,
          },
          {
            id: "ps-ux",
            kind: "experience",
            title: "Zero tarcia przed nauką.",
            body: "Uwaga zostaje przy treści, nie przy haśle.",
            heroFrame: true,
          },
          {
            id: "ps-out",
            kind: "outcome",
            title: "Ludzie wchodzą i biorą udział.",
            heroFrame: true,
          },
          {
            id: "ps-end",
            kind: "statement",
            title: "Jeśli ktoś myśli o drzwiach — drzwi zawiodły.",
          },
        ],
      },
      {
        id: "ai",
        kind: "ai",
        product: "AI Workflow",
        scenes: [
          {
            id: "ai-id",
            kind: "identity",
            title: "AI Workflow",
            body: "Automatyzacje, które skracają realną pracę.",
            heroFrame: true,
          },
          {
            id: "ai-reveal",
            kind: "reveal",
            title: "AI w procesie — nie na slajdzie.",
            body: "Tam, gdzie droga od zadania do odpowiedzi jest za długa.",
            heroFrame: true,
          },
          {
            id: "ai-f1",
            kind: "feature",
            title: "Cięcie powtarzalnych kroków.",
            body: "Kopiowanie i ręczna robota schodzą z drogi.",
            heroFrame: true,
          },
          {
            id: "ai-f2",
            kind: "feature2",
            title: "Mierzone wynikiem, nie demem.",
            body: "Zostaje tylko to, co faktycznie oszczędza czas.",
            heroFrame: true,
          },
          {
            id: "ai-ux",
            kind: "experience",
            title: "Człowiek wraca do decyzji.",
            body: "System bierze busywork. Ty bierzesz ocenę.",
            heroFrame: true,
          },
          {
            id: "ai-out",
            kind: "outcome",
            title: "Więcej uwagi. Mniej ręcznej roboty.",
            heroFrame: true,
          },
          {
            id: "ai-end",
            kind: "statement",
            title: "AI wtedy, gdy pomaga.",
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
            body: "Małe narzędzie. Szybka pętla.",
            heroFrame: true,
          },
          {
            id: "bug-reveal",
            kind: "reveal",
            title: "Sygnał nie ginie w czacie.",
            body: "Zgłoszenie ląduje tam, gdzie można na nim działać.",
            heroFrame: true,
          },
          {
            id: "bug-f1",
            kind: "feature",
            title: "Szybkie złapanie problemu.",
            body: "Od zauważenia do raportu — bez ceremonii.",
            heroFrame: true,
          },
          {
            id: "bug-f2",
            kind: "feature2",
            title: "Pętla: zbuduj → zobacz → zostaw albo wyrzuć.",
            body: "Eksperyment uczy albo znika.",
            heroFrame: true,
          },
          {
            id: "bug-ux",
            kind: "experience",
            title: "Feedback wraca do produktu.",
            body: "Nie do wątku, który umrze wieczorem.",
            heroFrame: true,
          },
          {
            id: "bug-out",
            kind: "outcome",
            title: "Pomysł zostaje tylko, jeśli się sprawdzi.",
            heroFrame: true,
          },
          {
            id: "bug-end",
            kind: "statement",
            title: "Uczę się, budując. Kasuję resztę.",
          },
        ],
      },
    ],
  },

  now: {
    anchor: "Teraz",
    title: "Obecnie:",
    lead: "",
    notes: [
      {
        id: "n1",
        text: "→ upraszczam systemy CEEA",
      },
      {
        id: "n2",
        text: "→ sprawdzam, gdzie AI faktycznie oszczędza czas",
      },
      {
        id: "n3",
        text: "→ buduję kilka małych rzeczy,\nktóre być może urosną w coś większego",
      },
    ],
  },
  invite: {
    anchor: "Napisz",
    statement: "Masz pomysł,\nproblem\nalbo pytanie?\n\nNapisz.",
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
    submit: "Wyślij do mnie",
    mailSubject: (name) => `Wiadomość od ${name}`,
    mailBody: (message, email) => `${message}\n\nE-mail zwrotny: ${email}`,
  },
  footer: {
    rights: `© ${new Date().getFullYear()} Karol Znojkiewicz`,
    top: "Wróć do początku ↑",
  },
};
