import type { Content } from "./types";

export const pl: Content = {
  locale: "pl",
  anchors: {
    projects: "projekty",
    about: "o-mnie",
    now: "dziennik",
    contact: "kontakt",
  },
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
    now: "Dziennik",
    contact: "Kontakt",
    menu: "Menu",
    close: "Zamknij",
    langLabel: "EN",
    langAria: "Switch to English",
  },
  hero: {
    name: "Karol Znojkiewicz",
    headline: "Systemy, które\nupraszczają pracę.",
    supporting: "Łączę strony, panele i automatyzacje — od oferty i zapisów po płatności, dokumenty oraz administrację.",
    projectsCta: "Zobacz projekty",
    contactCta: "Porozmawiajmy",
    scroll: "Dalej",
    scrollAria: "Przewiń dalej",
    portraitAlt: "Portret Karola Znojkiewicza",
  },
  about: {
    anchor: "O mnie · Sposób pracy",
    title: "Najpierw problem. Potem system, który go rozwiązuje.",
    lead: "Nie zaczynam od listy funkcji. Sprawdzam, gdzie proces wymaga ręcznej pracy, a następnie łączę potrzebne etapy w czytelną całość.",
    principle: "Najlepsza automatyzacja to ta, której nikt nie zauważa.",
    scenes: [
      {
        id: "problem",
        step: "01",
        label: "Problem",
        headline: "Zrozumieć, gdzie zacina się proces.",
        detail: "Mapuję ścieżkę użytkownika i źródło powtarzalnej pracy — zanim powstanie narzędzie.",
      },
      {
        id: "system",
        step: "02",
        label: "System",
        headline: "Połączyć etapy w jedną strukturę.",
        detail: "Strona, panel i administracja korzystają z tego samego procesu zamiast tworzyć osobne obejścia.",
      },
      {
        id: "result",
        step: "03",
        label: "Wynik",
        headline: "Zostawić prostszy sposób działania.",
        detail: "Mniej ręcznego przenoszenia informacji, mniej szukania i mniej zależności od pamiętania o każdym kroku.",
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
            eyebrow: "BUG REPORTER · PROJEKT UKOŃCZONY",
            title: "Zgłoszenie problemu zamiast poszukiwania go w wiadomościach.",
            detail:
              "Osobne narzędzie do zgłaszania błędów i uwag do stron. Projekt jest ukończony i działa — czeka na publikację online.",
            capabilities: ["Dla osób testujących i opiekunów stron", "Ukończony i działający", "Oczekuje na publikację online"],
            visualLabels: ["Strona", "Problem", "Zgłoszenie"],
          },
          {
            id: "bug-report",
            kind: "feature",
            eyebrow: "Założenie projektu",
            title: "Mniej „coś nie działa”. Więcej konkretu.",
            detail:
              "Najważniejsze jest uporządkowanie opisu problemu i miejsca, którego dotyczy. Dobre zgłoszenie daje punkt wyjścia do analizy, zamiast rozpoczynać długą wymianę pytań.",
            capabilities: ["Opis zauważonego problemu", "Wskazanie miejsca na stronie", "Gotowe zgłoszenie do analizy"],
            visualLabels: ["Zauważony", "Opisany", "Do analizy"],
          },
        ],
      },
    ],
  },
  now: {
    anchor: "Dziennik pracy",
    title: "Co teraz powstaje.",
    lead: "Dwa kierunki rozwoju. Jeden spójny ekosystem.",
    notes: [
      {
        id: "ceea-ai-bot",
        status: "W budowie",
        title: "Bot AI dla CEEA",
        text: "Pracuję nad botem AI dla CEEA jako kolejnym elementem rozwijanego ekosystemu.",
      },
      {
        id: "ceea-panel",
        status: "W rozwoju",
        title: "Panel CEEA",
        text: "Poprawiam panel i wdrażam nowe możliwości.",
      },
    ],
  },
  invite: {
    anchor: "Kontakt",
    statement: "Od problemu\ndo działającego rozwiązania.",
    lead: "Opisz krótko swój projekt lub proces, który chcesz uprościć. Kilka szczerych zdań wystarczy — odpowiem jak człowiek.",
    email: "kontakt@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    emailAction: "Napisz e-mail",
    copyAction: "Kopiuj adres",
    copiedAction: "Adres skopiowany",
    copyError: "Nie udało się skopiować. Zaznacz adres powyżej i skopiuj go ręcznie.",
  },
  footer: {
    rights: "© 2026 Karol Znojkiewicz",
    top: "Wróć do góry ↑",
  },
};
