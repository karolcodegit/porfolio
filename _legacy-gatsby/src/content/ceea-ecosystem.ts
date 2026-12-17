import type { CeeaEcosystemContent, Locale } from "./types";

const beatsPl: CeeaEcosystemContent["beats"] = [
  {
    id: "public",
    at: 0.08,
    label: "PUBLIC EXPERIENCE",
    title: "Publiczna warstwa.",
    body: "ceea.org.pl — katalog kursów i rejestracja rozpuszczają się w strumień danych.",
  },
  {
    id: "participant",
    at: 0.28,
    label: "PARTICIPANT SPACE",
    title: "Przestrzeń uczestnika.",
    body: "Konta, kursy i certyfikaty synchronizują się w holographicznym panelu.",
  },
  {
    id: "admin",
    at: 0.48,
    label: "ADMINISTRATION SYSTEM",
    title: "System administracji.",
    body: "Abstrakcyjne powierzchnie sterowania — przepływy, nie zrzuty ekranu.",
  },
  {
    id: "automation",
    at: 0.64,
    label: "AUTOMATION",
    title: "Automatyzacja.",
    body: "Rejestracje płyną między systemami po świecących ścieżkach.",
  },
  {
    id: "certification",
    at: 0.78,
    label: "CERTIFICATION",
    title: "Certyfikacja.",
    body: "Dokumenty powstają w czasie rzeczywistym — z danych, nie z szablonów.",
  },
  {
    id: "ai",
    at: 0.92,
    label: "AI WORKFLOWS",
    title: "Przepływy AI.",
    body: "Asystenci porządkują informacje. Interfejsy reagują zanim je zobaczysz.",
  },
];

const beatsEn: CeeaEcosystemContent["beats"] = [
  {
    id: "public",
    at: 0.08,
    label: "PUBLIC EXPERIENCE",
    title: "The public layer.",
    body: "ceea.org.pl — course catalogue and registration dissolve into live data.",
  },
  {
    id: "participant",
    at: 0.28,
    label: "PARTICIPANT SPACE",
    title: "Participant space.",
    body: "Accounts, courses and certificates sync through holographic pathways.",
  },
  {
    id: "admin",
    at: 0.48,
    label: "ADMINISTRATION SYSTEM",
    title: "Administration system.",
    body: "Abstract control surfaces — flows and graphs, never real admin data.",
  },
  {
    id: "automation",
    at: 0.64,
    label: "AUTOMATION",
    title: "Automation.",
    body: "Registrations travel between systems along glowing curved paths.",
  },
  {
    id: "certification",
    at: 0.78,
    label: "CERTIFICATION",
    title: "Certification.",
    body: "Documents form in real time — from data, not templates.",
  },
  {
    id: "ai",
    at: 0.92,
    label: "AI WORKFLOWS",
    title: "AI workflows.",
    body: "Assistants organise information. Interfaces react before you see them.",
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
