import type { Content } from "./types";

export const en: Content = {
  locale: "en",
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
    thoughts: "Thoughts",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    langLabel: "PL",
    langAria: "Przełącz na polski",
  },
  hero: {
    name: "Karol Znojkiewicz",
    headline: "I build things\nthat make a difference.",
    supporting: "Systems. Automation. AI.",
    scroll: "Scroll",
    scrollAria: "Scroll to continue",
    portraitAlt: "Portrait of Karol Znojkiewicz",
  },
  about: {
    anchor: "About",
    scenes: [
      {
        id: "problem",
        step: "01",
        label: "Problem",
        headline: "Friction shows up first.",
        detail:
          "I start where the process jams — before there is an idea for a tool.",
      },
      {
        id: "understanding",
        step: "02",
        label: "Understanding",
        headline: "Cause first, symptom later.",
        detail:
          "Before I add a feature, I ask where the friction comes from. I map the path, not a guess.",
      },
      {
        id: "system",
        step: "03",
        label: "System",
        headline: "I build structure that carries the work.",
        detail:
          "Not another workaround — a clear layout of inputs, core, and outputs.",
      },
      {
        id: "automation",
        step: "04",
        label: "Automation",
        headline: "Repeatable work should disappear.",
        detail:
          "Automation nobody needs to notice — manual loops leave the path.",
      },
      {
        id: "ai",
        step: "05",
        label: "AI",
        headline: "AI only where it actually saves time.",
        detail:
          "I test it in real processes. Experiment over a marketing roadmap.",
      },
      {
        id: "result",
        step: "06",
        label: "Result",
        headline: "When it works well, you stop thinking about it.",
        detail:
          "The outcome of the process: the CEEA ecosystem, Bug Reporter, and small tools that take work off the plate.",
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
            eyebrow: "BUG REPORTER · INDEPENDENT EXPERIMENT",
            title: "A clear issue report instead of searching through messages.",
            detail:
              "A standalone tool for reporting website errors and feedback. The project is in testing — I am exploring how to shorten the path from noticing a problem to submitting a clear report.",
            capabilities: ["For testers and website owners", "Testing stage", "Developed independently from the reported website"],
            visualLabels: ["Website", "Issue", "Report"],
          },
          {
            id: "bug-report",
            kind: "feature",
            eyebrow: "The hypothesis being tested",
            title: "Less “something is broken”. More useful context.",
            detail:
              "My focus is a structured description of the problem and the place it concerns. A good report should provide a starting point for analysis instead of beginning a long exchange of questions.",
            capabilities: ["Description of the observed issue", "Location on the website", "Usability testing before expanding scope"],
            visualLabels: ["Observed", "Described", "Ready for analysis"],
          },
        ],
      },
    ],
  },
  thoughts: {
    anchor: "Thoughts",
    items: [
      {
        id: "t1",
        text: "The best automation is the one nobody notices.",
      },
      {
        id: "t2",
        text: "Before I add a feature, I ask where the friction comes from.",
      },
      {
        id: "t3",
        text: "I’d rather ship a failed experiment than a perfect slide.",
      },
      {
        id: "t4",
        text: "The human problem first — then the technology.",
      },
      {
        id: "t5",
        text: "When a system works well,\nyou stop thinking about it.",
      },
    ],
  },
  now: {
    anchor: "Now",
    title: "What I'm working on",
    lead: "",
    notes: [
      {
        id: "n1",
        text: "→ improving CEEA systems",
      },
      {
        id: "n2",
        text: "→ exploring where AI actually saves time",
      },
      {
        id: "n3",
        text: "→ building small tools and experiments",
      },
    ],
  },
  invite: {
    anchor: "Contact",
    statement: "Have something in mind?\nLet's talk.",
    lead: "A few honest sentences are enough. I’ll reply like a person.",
    email: "karol@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    nameLabel: "Name",
    namePlaceholder: "What should I call you?",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    messageLabel: "Message",
    messagePlaceholder: "What are you working on?",
    submit: "Send",
    mailSubject: (name) => `Message from ${name}`,
    mailBody: (message, email) => `${message}\n\nReply to: ${email}`,
  },
  footer: {
    rights: "© 2026 Karol Znojkiewicz",
    top: "Back to top ↑",
  },
};
