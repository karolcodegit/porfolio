import type { CeeaEcosystemContent, Locale } from "./types";

const beatsPl: CeeaEcosystemContent["beats"] = [
  {
    id: "public",
    at: 0.08,
    label: "PUBLIC EXPERIENCE",
    title: "Publiczna warstwa.",
    body: "ceea.org.pl — katalog szkoleń, terminy i rejestracja uczestników w jednym miejscu.",
  },
  {
    id: "participant",
    at: 0.28,
    label: "PARTICIPANT SPACE",
    title: "Przestrzeń uczestnika.",
    body: "Kursy, materiały do pobrania, faktury i certyfikaty w panelu każdego uczestnika.",
  },
  {
    id: "admin",
    at: 0.48,
    label: "ADMINISTRATION SYSTEM",
    title: "System administracji.",
    body: "Rejestracje, wpłaty i dostęp do treści pod kontrolą organizatora.",
  },
  {
    id: "automation",
    at: 0.64,
    label: "AUTOMATION",
    title: "Automatyzacja.",
    body: "Po opłaceniu kursu system automatycznie aktywuje dostęp i wysyła materiały.",
  },
  {
    id: "certification",
    at: 0.78,
    label: "CERTIFICATION",
    title: "Certyfikacja.",
    body: "Po ukończeniu szkolenia uczestnik pobiera gotowy certyfikat z panelu.",
  },
  {
    id: "ai",
    at: 0.92,
    label: "AI WORKFLOWS",
    title: "Przepływy AI.",
    body: "Asystent AI odpowiadający na pytania uczestników — obecnie w budowie.",
  },
];

const beatsEn: CeeaEcosystemContent["beats"] = [
  {
    id: "public",
    at: 0.08,
    label: "PUBLIC EXPERIENCE",
    title: "The public layer.",
    body: "ceea.org.pl — course catalogue, dates and participant registration in one place.",
  },
  {
    id: "participant",
    at: 0.28,
    label: "PARTICIPANT SPACE",
    title: "Participant space.",
    body: "Courses, downloadable materials, invoices and certificates in each participant’s portal.",
  },
  {
    id: "admin",
    at: 0.48,
    label: "ADMINISTRATION SYSTEM",
    title: "Administration system.",
    body: "Registrations, payments and content access under the organiser’s control.",
  },
  {
    id: "automation",
    at: 0.64,
    label: "AUTOMATION",
    title: "Automation.",
    body: "Once a course is paid for, access is granted and materials are sent automatically.",
  },
  {
    id: "certification",
    at: 0.78,
    label: "CERTIFICATION",
    title: "Certification.",
    body: "After completing the course, participants download their certificate from the portal.",
  },
  {
    id: "ai",
    at: 0.92,
    label: "AI WORKFLOWS",
    title: "AI workflows.",
    body: "An AI assistant answering participant questions — currently in development.",
  },
];

export const ceeaEcosystemPl: CeeaEcosystemContent = {
  locale: "pl",
  seo: {
    title: "CEEA Ecosystem — Karol Znojkiewicz",
    description:
      "Cinematiczny pokaz cyfrowego ekosystemu medycznego CEEA — system zbudowany przez Karola Znojkiewicza.",
  },
  skipToSite: "Pomiń i wróć do CEEA",
  backToSite: "← CEEA w portfolio",
  langLabel: "EN",
  langAria: "Switch to English",
  scrollHint: "Przewiń, by podróżować przez ekosystem",
  reducedMotionTitle: "CEEA Digital Ecosystem",
  reducedMotionBody:
    "Trzy połączone warstwy: publiczna strona, przestrzeń uczestnika i abstrakcyjny system administracji — zbudowane jako jeden żyjący ekosystem.",
  textAlternative:
    "Trójwymiarowa podróż przez ekosystem CEEA. Najpierw holograficzna warstwa publicznej strony ceea.org.pl z katalogiem kursów i rejestracją. Następnie przestrzeń uczestnika z kontami, kursami i certyfikatami. Na końcu abstrakcyjny system administracji ze strumieniami analityki i przepływami AI. Między nimi płyną cząstki rejestracji po świecących ścieżkach. Autor systemu: Karol Znojkiewicz.",
  canvasAria: "Interaktywna scena 3D ekosystemu CEEA, sterowana przewijaniem",
  beats: beatsPl,
};

export const ceeaEcosystemEn: CeeaEcosystemContent = {
  locale: "en",
  seo: {
    title: "CEEA Ecosystem — Karol Znojkiewicz",
    description:
      "A cinematic showcase of the CEEA digital medical ecosystem — a system built by Karol Znojkiewicz.",
  },
  skipToSite: "Skip and return to CEEA",
  backToSite: "← CEEA on the site",
  langLabel: "PL",
  langAria: "Przełącz na polski",
  scrollHint: "Scroll to travel through the ecosystem",
  reducedMotionTitle: "CEEA Digital Ecosystem",
  reducedMotionBody:
    "Three connected layers: the public site, participant space, and an abstract administration system — one living ecosystem.",
  textAlternative:
    "A three-dimensional journey through the CEEA ecosystem. First, a holographic public layer for ceea.org.pl with course catalogue and registration. Next, the participant space with accounts, courses and certificates. Finally, an abstract administration system with analytics streams and AI workflows. Registration particles flow between them on glowing paths. System engineer: Karol Znojkiewicz.",
  canvasAria: "Scroll-driven interactive 3D scene of the CEEA ecosystem",
  beats: beatsEn,
};

export function getCeeaEcosystemContent(
  locale: Locale,
): CeeaEcosystemContent {
  return locale === "en" ? ceeaEcosystemEn : ceeaEcosystemPl;
}
