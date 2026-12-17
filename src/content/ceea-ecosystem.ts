import type { CeeaEcosystemContent, Locale } from "./types";

const beatsPl: CeeaEcosystemContent["beats"] = [
  {
    id: "public",
    step: "01",
    at: 0.085,
    window: [0, 0.17],
    label: "STRONA PUBLICZNA",
    title: "Uczestnik znajduje kurs i zapisuje się.",
    body: "Na ceea.org.pl kursant przegląda katalog szkoleń, sprawdza program, termin i liczbę wolnych miejsc. Formularz zgłoszeniowy prowadzi go przez wybór kursu i podanie danych — bez mailowania i ręcznego przepisywania.",
    details: [
      "Katalog kursów stacjonarnych i online",
      "Termin, cena i liczba miejsc na bieżąco",
      "Zgłoszenie zapisywane od razu w systemie",
    ],
  },
  {
    id: "automation",
    step: "02",
    at: 0.25,
    window: [0.17, 0.335],
    label: "PŁATNOŚĆ I AUTOMATYZACJA",
    title: "Po wpłacie dostęp aktywuje się sam.",
    body: "Po opłaceniu kursu system automatycznie tworzy lub aktualizuje konto uczestnika i przypisuje mu szkolenie. Uczestnik dostaje e-mail z potwierdzeniem i linkiem do panelu — bez ręcznego zakładania kont przez organizatora.",
    details: [
      "Potwierdzenie płatności online",
      "Automatyczna aktywacja kursu na koncie",
      "E-mail powitalny z materiałami przed szkoleniem",
    ],
  },
  {
    id: "participant",
    step: "03",
    at: 0.42,
    window: [0.335, 0.5],
    label: "PRZESTRZEŃ UCZESTNIKA",
    title: "Wszystkie materiały i dokumenty w jednym miejscu.",
    body: "Zalogowany uczestnik widzi swoje szkolenia, postęp oraz pakiet materiałów przed i po kursie. W panelu pobiera też fakturę — koniec z szukaniem załączników w skrzynce mailowej.",
    details: [
      "Postęp w module i dostęp do kolejnych lekcji",
      "Materiały PDF do pobrania offline",
      "Faktury i potwierdzenia wpłat na koncie",
    ],
  },
  {
    id: "certificate",
    step: "04",
    at: 0.58,
    window: [0.5, 0.665],
    label: "CERTYFIKACJA",
    title: "Po szkoleniu certyfikat czeka w panelu.",
    body: "Po ukończeniu szkolenia uczestnik pobiera gotowy certyfikat z nazwiskiem, tytułem kursu, datą i punktami edukacyjnymi. Dokument jest przypisany do konta, więc zawsze można do niego wrócić.",
    details: [
      "Certyfikat z nazwiskiem i zakresem szkolenia",
      "Data wydania i punkty edukacyjne",
      "Trwały dostęp w zakładce Certyfikaty",
    ],
  },
  {
    id: "admin",
    step: "05",
    at: 0.75,
    window: [0.665, 0.83],
    label: "PULPIT ORGANIZATORA",
    title: "Organizator widzi całość, nie tylko listę maili.",
    body: "W jednym widoku widać rejestracje, wpłaty i osoby oczekujące na płatność. Organizator zarządza ofertą kursów, uczestnikami i treściami strony, a statusy aktualizują się wspólnie z panelem uczestnika.",
    details: [
      "Rejestracje i wpłaty z podsumowaniem",
      "Statusy: potwierdzony, oczekuje na płatność",
      "Zarządzanie kursami, uczestnikami i treściami",
    ],
  },
  {
    id: "ai",
    step: "06",
    at: 0.92,
    window: [0.83, 1],
    label: "PRZEPŁYWY AI · W BUDOWIE",
    title: "Asystent odpowiada na pytania o szkolenie.",
    body: "Kolejnym etapem rozwoju jest asystent AI wsparty treściami CEEA. Ma odpowiadać na powtarzalne pytania o program, lokalizację i materiały przed szkoleniem, odciążając organizatora w codziennej obsłudze.",
    details: [
      "Odpowiedzi na podstawie treści kursów",
      "Wsparcie przed szkoleniem i w trakcie",
      "Element rozwijany jako część ekosystemu",
    ],
  },
];

const beatsEn: CeeaEcosystemContent["beats"] = [
  {
    id: "public",
    step: "01",
    at: 0.085,
    window: [0, 0.17],
    label: "PUBLIC WEBSITE",
    title: "Participants find a course and enrol.",
    body: "On ceea.org.pl, participants browse the course catalogue, check the programme, dates and remaining seats. The enrolment form captures their details and chosen course — no back-and-forth emails or manual data entry.",
    details: [
      "Catalogue of in-person and online courses",
      "Up-to-date dates, pricing and seat count",
      "Enrolments saved directly in the system",
    ],
  },
  {
    id: "automation",
    step: "02",
    at: 0.25,
    window: [0.17, 0.335],
    label: "PAYMENT & AUTOMATION",
    title: "Access activates automatically after payment.",
    body: "Once a course is paid for, the system creates or updates the participant’s account and enrols them in the course. They receive a confirmation email with a portal link — no manual account setup by the organiser.",
    details: [
      "Online payment confirmation",
      "Automatic course activation on the account",
      "Welcome email with pre-course materials",
    ],
  },
  {
    id: "participant",
    step: "03",
    at: 0.42,
    window: [0.335, 0.5],
    label: "PARTICIPANT PORTAL",
    title: "All materials and documents in one place.",
    body: "Signed-in participants see their courses, progress and pre- and post-course materials. They also download invoices from the portal — no more digging through inbox attachments.",
    details: [
      "Module progress and lesson access",
      "Downloadable PDF materials for offline use",
      "Invoices and payment confirmations on the account",
    ],
  },
  {
    id: "certificate",
    step: "04",
    at: 0.58,
    window: [0.5, 0.665],
    label: "CERTIFICATION",
    title: "After the course, the certificate waits in the portal.",
    body: "After completing the training, participants download a certificate with their name, course title, date and CPD points. It stays attached to their account so they can return to it anytime.",
    details: [
      "Certificate with name and course scope",
      "Issue date and CPD points",
      "Permanent access under the Certificates tab",
    ],
  },
  {
    id: "admin",
    step: "05",
    at: 0.75,
    window: [0.665, 0.83],
    label: "ORGANISER DASHBOARD",
    title: "The organiser sees the whole picture, not just emails.",
    body: "Registrations, payments and participants awaiting payment are visible in one view. The organiser manages the course offer, participants and website content, with statuses shared across the participant portal.",
    details: [
      "Registrations and revenue summary",
      "Statuses: confirmed, awaiting payment",
      "Course, participant and content management",
    ],
  },
  {
    id: "ai",
    step: "06",
    at: 0.92,
    window: [0.83, 1],
    label: "AI WORKFLOWS · IN PROGRESS",
    title: "An assistant answers course questions.",
    body: "The next stage of development is an AI assistant grounded in CEEA content. It will answer recurring questions about the programme, venue and pre-course materials, easing the organiser’s day-to-day workload.",
    details: [
      "Answers grounded in course content",
      "Support before and during the training",
      "Actively developed as part of the ecosystem",
    ],
  },
];

export const ceeaEcosystemPl: CeeaEcosystemContent = {
  locale: "pl",
  seo: {
    title: "CEEA Ecosystem — Karol Znojkiewicz",
    description:
      "Przepływ cyfrowego ekosystemu CEEA: od oferty kursów i płatności, przez automatyzację i panel uczestnika, po certyfikację i pulpit organizatora.",
  },
  skipToSite: "Pomiń i wróć do CEEA",
  backToSite: "← CEEA w portfolio",
  langLabel: "EN",
  langAria: "Switch to English",
  intro: {
    kicker: "CEEA · JAK DZIAŁA SYSTEM",
    title: "Od zapisu na kurs po certyfikat. Jeden przepływ.",
    lead: "CEEA łączy publiczną stronę z kursami, płatności, panel uczestnika i zaplecze organizatora. Zamiast osobnych narzędzi dla każdego etapu — jeden proces, w którym widać, co dzieje się z każdym zgłoszeniem.",
  },
  scrollHint: "Przewiń, by przejść przez kolejne etapy",
  stageKicker: "ETAP",
  flow: {
    kicker: "PRZEPŁYW DANYCH",
    title: "Co się dzieje między poszczególnymi systemami.",
    lead: "Każdy etap przekazuje dane dalej automatycznie. Organizator nie przepisuje zgłoszeń, a uczestnik nie musi pytać o dostęp czy dokumenty.",
    steps: [
      {
        from: "Strona publiczna",
        to: "Rejestracja w systemie",
        description:
          "Wybór kursu i wysłanie formularza tworzy zgłoszenie z przypisanym szkoleniem i statusem początkowym.",
      },
      {
        from: "Płatność online",
        to: "Automatyczna aktywacja",
        description:
          "Potwierdzenie wpłaty uruchamia aktywację konta, przypisanie kursu i wysyłkę e-maila z materiałami.",
      },
      {
        from: "Konto uczestnika",
        to: "Nauka i dokumenty",
        description:
          "Uczestnik pobiera materiały, śledzi postęp i ma fakturę pod ręką, a po kursie odbiera certyfikat.",
      },
      {
        from: "Zaplecze organizatora",
        to: "Kontrola i rozwój",
        description:
          "Wszystkie statusy i wpłaty trafiają do jednego pulpitu, a asystent AI wspiera obsługę pytań.",
      },
    ],
  },
  systems: {
    kicker: "WARSTWY SYSTEMU",
    title: "Trzy główne części, które ze sobą rozmawiają.",
    items: [
      {
        name: "Strona publiczna",
        description:
          "Wizytówka i katalog szkoleń dostępny dla każdego. Jej zadaniem jest zamienić zainteresowanie kursem w kompletne zgłoszenie.",
        features: ["Katalog i szczegóły kursów", "Terminy, ceny i miejsca", "Formularz rejestracyjny"],
      },
      {
        name: "Panel uczestnika",
        description:
          "Osobiste miejsce kursanta po zalogowaniu. Zastępuje rozproszone wiadomości, załączniki PDF i przelewy potwierdzane mailem.",
        features: ["Moje kursy i postęp", "Materiały do pobrania", "Faktury i certyfikaty"],
      },
      {
        name: "Pulpit organizatora",
        description:
          "Centrum dowodzenia codziennej pracą CEEA. Daje pełny obraz rejestracji, wpłat i treści bez przełączania między narzędziami.",
        features: ["Statystyki i ostatnie zgłoszenia", "Obsługa płatności i statusów", "Zarządzanie ofertą i asystent AI"],
      },
    ],
  },
  outro: {
    title: "System działa i jest stale rozwijany.",
    body: "CEEA obsługuje pełną ścieżkę szkolenia medycznego — od pierwszego wejścia na stronę po wydanie certyfikatu.",
    primaryLabel: "Odwiedź ceea.org.pl",
    primaryHref: "https://ceea.org.pl",
    secondaryLabel: "Wróć do projektu w portfolio",
    secondaryHref: "/#project-ceea",
    credit: "Projekt i rozwój systemu: Karol Znojkiewicz",
  },
  reducedMotionTitle: "CEEA Digital Ecosystem",
  reducedMotionBody:
    "Trzy połączone warstwy: publiczna strona, przestrzeń uczestnika i pulpit organizatora — zbudowane jako jeden przepływ.",
  textAlternative:
    "Opis przepływu ekosystemu CEEA. Uczestnik przegląda kursy na ceea.org.pl i wysyła zgłoszenie. Po opłaceniu kursu automatyzacja aktywuje konto i wysyła materiały. W panelu uczestnika dostępne są kursy, postęp, faktury i certyfikat ukończenia. Organizator zarządza rejestracjami, wpłatami i treściami z pulpitu, a w budowie jest asystent AI. System zbudował Karol Znojkiewicz.",
  canvasAria: "Interaktywna scena 3D pokazująca kolejne etapy ekosystemu CEEA",
  beats: beatsPl,
};

export const ceeaEcosystemEn: CeeaEcosystemContent = {
  locale: "en",
  seo: {
    title: "CEEA Ecosystem — Karol Znojkiewicz",
    description:
      "The flow of the CEEA digital ecosystem: from course catalogue and payments, through automation and the participant portal, to certification and the organiser dashboard.",
  },
  skipToSite: "Skip and return to CEEA",
  backToSite: "← CEEA on the site",
  langLabel: "PL",
  langAria: "Przełącz na polski",
  intro: {
    kicker: "CEEA · HOW THE SYSTEM WORKS",
    title: "From course enrolment to certificate. One flow.",
    lead: "CEEA connects the public course site, payments, participant portal and organiser back office. Instead of separate tools for every stage, one process shows exactly what happens to every registration.",
  },
  scrollHint: "Scroll to walk through each stage",
  stageKicker: "STAGE",
  flow: {
    kicker: "DATA FLOW",
    title: "What happens between the systems.",
    lead: "Each stage hands data over automatically. The organiser never retypes registrations, and participants never have to chase access or documents.",
    steps: [
      {
        from: "Public website",
        to: "Registration in the system",
        description:
          "Choosing a course and submitting the form creates an enrolment with its course attached and an initial status.",
      },
      {
        from: "Online payment",
        to: "Automatic activation",
        description:
          "Payment confirmation triggers account activation, course assignment and an email with the materials.",
      },
      {
        from: "Participant account",
        to: "Learning and documents",
        description:
          "Participants download materials, track progress and keep invoices handy, then collect their certificate after the course.",
      },
      {
        from: "Organiser back office",
        to: "Control and growth",
        description:
          "Every status and payment lands on one dashboard, while the AI assistant supports recurring questions.",
      },
    ],
  },
  systems: {
    kicker: "SYSTEM LAYERS",
    title: "Three main parts that talk to each other.",
    items: [
      {
        name: "Public website",
        description:
          "The public catalogue of medical training. Its job is to turn course interest into a complete enrolment.",
        features: ["Course catalogue and details", "Dates, pricing and seats", "Enrolment form"],
      },
      {
        name: "Participant portal",
        description:
          "A personal space after sign-in. It replaces scattered messages, PDF attachments and email payment confirmations.",
        features: ["My courses and progress", "Downloadable materials", "Invoices and certificates"],
      },
      {
        name: "Organiser dashboard",
        description:
          "The day-to-day control centre for CEEA. It gives a full picture of registrations, payments and content in one place.",
        features: ["Stats and recent registrations", "Payment and status handling", "Course management and AI assistant"],
      },
    ],
  },
  outro: {
    title: "The system is live and continuously developed.",
    body: "CEEA handles the full medical training journey — from the first visit on the website to issuing the certificate.",
    primaryLabel: "Visit ceea.org.pl",
    primaryHref: "https://ceea.org.pl",
    secondaryLabel: "Back to the portfolio project",
    secondaryHref: "/en#project-ceea",
    credit: "System design and development: Karol Znojkiewicz",
  },
  reducedMotionTitle: "CEEA Digital Ecosystem",
  reducedMotionBody:
    "Three connected layers: the public site, participant portal and organiser dashboard — built as one flow.",
  textAlternative:
    "Description of the CEEA ecosystem flow. Participants browse courses on ceea.org.pl and submit an enrolment. After payment, automation activates the account and sends materials. The participant portal holds courses, progress, invoices and the completion certificate. The organiser manages registrations, payments and content from a dashboard, with an AI assistant in development. Built by Karol Znojkiewicz.",
  canvasAria: "Interactive 3D scene showing the stages of the CEEA ecosystem",
  beats: beatsEn,
};

export function getCeeaEcosystemContent(
  locale: Locale,
): CeeaEcosystemContent {
  return locale === "en" ? ceeaEcosystemEn : ceeaEcosystemPl;
}
