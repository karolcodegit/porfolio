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
    eyebrow: "CEEA · PROJECT 01",
    product: "CEEA digital ecosystem",
    ecosystemLinkLabel: "See the ecosystem in 3D",
    ecosystemLinkHref: "/en/ceea-ecosystem",
    openProjectLabel: "Open project",
    nodes: {
      courses: "Courses",
      participants: "Participants",
      materials: "Materials",
      certificates: "Certificates",
      administration: "Administration",
      access: "Access",
    },
    scenes: [
      {
        id: "ecosystem",
        step: "01",
        label: "Ecosystem",
        headline: "One system. Many connected parts.",
        detail:
          "Courses, participants, materials, certificates, administration and access — nodes of a single ecosystem.",
      },
      {
        id: "flow",
        step: "02",
        label: "Flow",
        headline: "Information moves between the nodes.",
        detail:
          "Enrolment, materials and decisions do not sit in silos — they travel along the system’s connections.",
      },
      {
        id: "problem",
        step: "03",
        label: "Problem",
        headline: "When every piece lives apart.",
        detail:
          "Courses, materials, certificates and access scatter across separate paths — administration turns manual and brittle.",
      },
      {
        id: "why",
        step: "04",
        label: "Why CEEA",
        headline: "One place instead of many tools.",
        detail:
          "CEEA brings courses, participants, materials, certificates, administration and access into one ecosystem.",
      },
      {
        id: "entry",
        step: "05",
        label: "Entry",
        headline: "The public site opens the door.",
        detail:
          "ceea.org.pl is the entry point: catalogue, programme and registration — participation starts here.",
        ctaLabel: "Visit CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "participant",
        step: "06",
        label: "Participant",
        headline: "A journey through the system, not a pile of links.",
        detail:
          "Access → courses → materials → certificates: one path through the ecosystem.",
        ctaLabel: "Open participant portal",
        ctaHref: "https://panel.ceea.org.pl/",
        ctaExternal: true,
      },
      {
        id: "admin",
        step: "07",
        label: "Administrator",
        headline: "One back office steers the whole network.",
        detail:
          "Organisers run courses, participants, materials, certificates and access from the admin panel.",
        ctaLabel: "Open admin panel",
        ctaHref: "https://panel.ceea.org.pl/ceea-poznan-admin",
        ctaExternal: true,
      },
      {
        id: "impact",
        step: "08",
        label: "Impact",
        headline: "Less friction. More continuity.",
        detail:
          "Enrolment, materials and certificates stop being separate islands — a clear path through the system remains.",
      },
      {
        id: "unite",
        step: "09",
        label: "Together",
        headline: "The ecosystem comes together again.",
        detail:
          "Entry, participation and administration return to the same map — one system, many roles.",
        ctaLabel: "See the ecosystem in 3D",
        ctaHref: "/en/ceea-ecosystem",
        ctaExternal: false,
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
