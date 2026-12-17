import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  anchors: {
    projects: "projects",
    about: "about",
    now: "journal",
    contact: "contact",
  },
  seo: {
    title: "Karol Znojkiewicz — Systems, Automation & AI",
    description:
      "I build systems, automation and digital solutions that make work simpler.",
  },
  nav: {
    homeAria: "Karol — begin",
    home: "Home",
    about: "About",
    projects: "Projects",
    now: "Journal",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    langLabel: "PL",
    langAria: "Przełącz na polski",
  },
  hero: {
    name: "Karol Znojkiewicz",
    headline: "Systems that\nmake work simpler.",
    supporting: "I connect websites, portals and automation — from offers and enrolment to payments, documents and administration.",
    projectsCta: "View projects",
    contactCta: "Let’s talk",
    scroll: "Scroll",
    scrollAria: "Scroll to continue",
    portraitAlt: "Portrait of Karol Znojkiewicz",
  },
  about: {
    anchor: "About · How I work",
    title: "Problem first. Then a system that solves it.",
    lead: "I do not start with a feature list. I find where a process creates repetitive manual work, then connect the necessary stages into a clear whole.",
    principle: "The best automation is the one nobody notices.",
    scenes: [
      {
        id: "problem",
        step: "01",
        label: "Problem",
        headline: "Understand where the process gets stuck.",
        detail: "I map the user journey and the source of repetitive work before designing the tool.",
      },
      {
        id: "system",
        step: "02",
        label: "System",
        headline: "Connect the stages into one structure.",
        detail: "The website, portal and administration share one process instead of creating separate workarounds.",
      },
      {
        id: "result",
        step: "03",
        label: "Outcome",
        headline: "Leave a simpler way of working.",
        detail: "Less manual transfer of information, less searching and fewer steps that depend on someone remembering them.",
      },
    ],
  },
  ceeaChapter: {
    eyebrow: "CEEA · LIVE SYSTEM",
    product: "CEEA digital ecosystem",
    headline: "The entire training journey. One connected system.",
    summary:
      "CEEA connects the public course catalogue, enrolment, payments, documents, learning materials and administration. Instead of separate tools for every stage, participants and organisers work within one process.",
    statusLabel: "Status",
    status: "Live and continuously developed",
    audienceLabel: "Who it is for",
    audience: "Participants and organisers of medical training",
    roleLabel: "My role",
    role: "Development, integrations and system maintenance",
    publicLinkLabel: "Visit ceea.org.pl",
    publicLinkHref: "https://ceea.org.pl",
    ecosystemLinkLabel: "Explore the ecosystem in 3D",
    ecosystemLinkHref: "/en/ceea-ecosystem",
    visuals: {
      publicSite: "Public website",
      publicSiteDetail: "Course catalogue and enrolment",
      participantPortal: "Participant portal",
      participantPortalDetail: "Materials, invoices and certificates",
      administration: "Administration panel",
      administrationDetail: "Payments and organisational operations",
      journeySteps: ["Choose a course", "Enrol", "Payment", "Access"],
      participantAreas: ["My courses", "Materials", "Invoices", "Certificates"],
      adminAreas: ["Courses", "Participants", "Payments", "Invoices", "Content", "Communication"],
    },
    scenes: [
      {
        id: "journey",
        label: "Participant journey",
        headline: "From finding a course to access, without changing context.",
        detail:
          "The public website is not a separate site next to the portal. It starts the same process: a participant explores the catalogue, submits an enrolment and moves through the next stages within one ecosystem.",
        capabilities: ["Course catalogue and details", "Participant registration", "Enrolment connected to further processing"],
      },
      {
        id: "participant",
        label: "Participant portal",
        headline: "Everything participants need. Without searching their inbox.",
        detail:
          "After signing in, participants have one space for their courses and documents. Materials, invoices and certificates belong to their participation instead of living as scattered files and messages.",
        capabilities: ["Access to assigned courses", "Materials in one place", "Invoices and certificates on the account"],
      },
      {
        id: "admin",
        label: "Organisation back office",
        headline: "Administrators see operations, not just a list of enrolments.",
        detail:
          "The advanced panel brings courses, participants, payments, invoices and website content together. It supports the day-to-day running of CEEA — from publishing the offer to billing and participant support.",
        capabilities: ["Course and participant management", "Payment and invoice processing", "Content updates and communication"],
      },
    ],
  },
  rooms: {
    anchor: "Projects",
    items: [
      {
        id: "bug",
        kind: "bug",
        product: "Bug Reporter",
        scenes: [
          {
            id: "bug-id",
            kind: "identity",
            eyebrow: "BUG REPORTER · COMPLETED PROJECT",
            title: "A clear issue report instead of searching through messages.",
            detail:
              "A standalone tool for reporting website errors and feedback. The project is complete and working — it is waiting to be published online.",
            capabilities: ["For testers and website owners", "Complete and working", "Awaiting online publication"],
            visualLabels: ["Website", "Issue", "Report"],
          },
          {
            id: "bug-report",
            kind: "feature",
            eyebrow: "Project principle",
            title: "Less “something is broken”. More useful context.",
            detail:
              "The focus is a structured description of the problem and the place it concerns. A good report provides a starting point for analysis instead of beginning a long exchange of questions.",
            capabilities: ["Description of the observed issue", "Location on the website", "A report ready for analysis"],
            visualLabels: ["Observed", "Described", "Ready for analysis"],
          },
        ],
      },
    ],
  },
  now: {
    anchor: "Work journal",
    title: "Currently in progress.",
    lead: "Two development tracks. One connected ecosystem.",
    notes: [
      {
        id: "ceea-ai-bot",
        status: "In development",
        title: "AI bot for CEEA",
        text: "I am working on an AI bot for CEEA as the next element of the growing ecosystem.",
      },
      {
        id: "ceea-panel",
        status: "Ongoing improvements",
        title: "CEEA panel",
        text: "I am improving the panel and implementing new capabilities.",
      },
    ],
  },
  invite: {
    anchor: "Contact",
    statement: "From problem\nto a working solution.",
    lead: "Briefly describe your project or a process you want to simplify. A few honest sentences are enough — I’ll reply like a person.",
    email: "kontakt@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    emailAction: "Write an email",
    copyAction: "Copy address",
    copiedAction: "Address copied",
    copyError: "Could not copy the address. Select it above and copy it manually.",
  },
  footer: {
    rights: "© 2026 Karol Znojkiewicz",
    top: "Back to top ↑",
  },
};
