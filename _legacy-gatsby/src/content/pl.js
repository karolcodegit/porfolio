import { SITE } from "./site";

const locationsLine = SITE.locations
  .map((l) => `${l.city}, ${l.country}`)
  .join(" · ");

export const pl = {
  locale: "pl",
  path: "/",
  alternatePath: "/en/",
  seo: {
    title: `Karol Znojkiewicz — Programista React i Gatsby | Poznań & Almere`,
    description: `Tworzę szybkie, responsywne strony w React i Gatsby. Ponad ${SITE.yearsExperience} lat doświadczenia. Portfolio: m.in. CEEA Poznań. Kontakt: Poznań i Almere.`,
  },
  nav: {
    about: "O mnie",
    projects: "Realizacje",
    stack: "Stack",
    contact: "Kontakt",
    langLabel: "EN",
    langAria: "Switch to English",
    skip: "Przejdź do treści",
    menuOpen: "Otwórz menu",
    menuClose: "Zamknij menu",
  },
  hero: {
    brand: SITE.name,
    lead: "Programista React i Gatsby. Strony, które łączą estetykę z działaniem.",
    ctaPrimary: "Zobacz realizacje",
    ctaSecondary: "Napisz do mnie",
    greeting: "Cześć — miło Cię widzieć.",
  },
  reveal: {
    label: "Od kodu do formy",
    text: "Po scrollu poznajesz człowieka za projektem — w ruchu, nie tylko na wizytówce.",
  },
  about: {
    title: "Kod i równowaga",
    paragraphs: [
      `Jestem programistą z ponad ${SITE.yearsExperience}-letnim doświadczeniem w tworzeniu stron internetowych. Specjalizuję się w React i Gatsby: buduję dynamiczne, responsywne interfejsy, które są atrakcyjne i użyteczne.`,
      "Poza ekranem biegam, spaceruję i jeżdżę na rowerze. Ta równowaga utrzymuje świeże podejście do problemów i czysty fokus w pracy.",
    ],
    fact: `Ponad ${SITE.yearsExperience} lat przy stronach internetowych`,
  },
  projects: {
    title: "Wybrane realizacje",
    lead: "Projekty, które pokazują sposób pracy — od publicznej strony po bezpieczne panele.",
    items: [
      {
        title: "CEEA Poznań",
        description:
          "Strona ośrodka szkoleniowego (anestezjologia i intensywna terapia): zarządzanie kursami, rejestracja uczestników, archiwum edycji.",
      },
      {
        title: "CEEA Panel Administratora",
        description:
          "Panel z logowaniem TOTP (Microsoft Authenticator): kursy, materiały, uczestnicy; synchronizacja z Airtable.",
      },
      {
        title: "CEEA Panel Uczestnika",
        description:
          "Dostęp do materiałów przez magic link — bez hasła: lista kursów i materiałów edukacyjnych.",
      },
    ],
  },
  stack: {
    title: "Narzędzia na co dzień",
    lead: "Stack, którym buduję produkcyjnie.",
    items: SITE.stack,
  },
  contact: {
    title: "Porozmawiajmy",
    lead: "Masz pomysł na projekt? Napisz lub zadzwoń.",
    emailLabel: "Email",
    phoneLabel: "Telefon",
    locationLabel: "Lokalizacja",
    locations: locationsLine,
    form: {
      name: "Imię",
      email: "E-mail",
      message: "Wiadomość",
      submit: "Wyślij wiadomość",
      sending: "Wysyłanie…",
      success: "Wiadomość wysłana. Odezwę się wkrótce.",
      error: "Nie udało się wysłać. Spróbuj ponownie lub napisz maila.",
      mailtoFallback: "Napisz maila",
      callFallback: "Zadzwoń",
    },
  },
  footer: {
    rights: `© ${new Date().getFullYear()} ${SITE.name}`,
  },
  portraitAlt: `${SITE.name} — portret`,
};
