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
  rooms: {
    anchor: "Projects",
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Digital Ecosystem",
        scenes: [
          {
            id: "ceea-id",
            kind: "identity",
            eyebrow: "CEEA · PROJECT 01",
            title: "CEEA’s digital ecosystem.",
            detail: "The website brings people to courses, the participant panel supports attendance, and the admin panel runs the operations.",
            visualLabels: ["Main website", "Participant panel", "Admin panel"],
            visualMode: "ceea-object",
            ctaLabel: "See the ecosystem in 3D",
            ctaHref: "/en/ceea-ecosystem",
          },
          {
            id: "ceea-web",
            kind: "feature",
            title: "Main website — from discovering a course to registering.",
            detail: "The public site helps visitors find a course and learn how to take part.",
            capabilities: ["Course catalogue and dates", "Programmes and course information", "Registration, books, FAQ and contact"],
            visualLabels: ["Main website"],
            visualSrc: "/projects/ceea/course-neurology.webp",
            visualAlt: "CEEA public website — course and registration",
          },
          {
            id: "ceea-participant",
            kind: "feature2",
            title: "Participant panel — everything needed for a course.",
            detail: "After signing in, participants see the courses confirmed by the organiser.",
            capabilities: ["List of assigned courses", "PDF, video and presentation materials", "Open or download files", "Certificate after course completion"],
            visualLabels: ["Participant panel"],
            visualSrc: "/projects/ceea/participant-portal.webp",
            visualAlt: "CEEA participant panel",
          },
          {
            id: "ceea-admin",
            kind: "experience",
            title: "Admin panel — course operations in one place.",
            detail: "The CEEA team manages courses, materials and participants from a single workspace.",
            capabilities: ["Create and edit courses; active and archived statuses", "Materials and participant lists", "Payments, invoices, books and staff", "Email, sponsors, FAQs, administrators, media and resources"],
            visualLabels: ["Admin panel"],
            visualSrc: "/projects/ceea/admin-panel.webp",
            visualAlt: "CEEA admin panel",
            ctaLabel: "See the ecosystem in 3D",
            ctaHref: "/en/ceea-ecosystem",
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
            detail: "An independent tool for reporting website errors.",
            visualLabels: ["Website", "Error", "Bug Reporter"],
            heroFrame: true,
          },
          {
            id: "bug-report",
            kind: "feature",
            title: "Report errors outside the main site.",
            detail: "A separate tool for reporting issues found on a website.",
            visualLabels: ["Website", "Error report"],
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
            detail: "My experiments and real automation solutions.",
            visualLabels: ["AI", "Automation"],
            heroFrame: true,
          },
          {
            id: "ai-experiments",
            kind: "feature",
            title: "Experiments in real processes.",
            detail: "I explore practical uses of AI and automation.",
            visualLabels: ["AI", "Process", "Experiment"],
            heroFrame: true,
          },
          {
            id: "ai-automation",
            kind: "feature2",
            title: "Less repetitive work.",
            detail: "Only work and experiments I am actually building.",
            visualLabels: ["Repeated task", "Automation"],
            heroFrame: true,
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
