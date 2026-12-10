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
    finalLinksLabel: "Explore the ecosystem",
    journeySteps: [
      "Discovery",
      "Registration",
      "Access",
      "Portal",
      "Materials",
      "Certificate",
    ],
    courseCards: ["Specialist course", "Clinical session", "Training module"],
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
        id: "discover",
        step: "03",
        label: "Discovery",
        headline: "The participant finds a course.",
        detail:
          "On the public site they browse the catalogue and choose the training they want to take.",
        ctaLabel: "Visit CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "register",
        step: "04",
        label: "Registration",
        headline: "Registration links the person to the course.",
        detail:
          "Signing up opens the path to participation — the same ecosystem receives the enrolment.",
        ctaLabel: "Visit CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "access",
        step: "05",
        label: "Access",
        headline: "Access opens the participant portal.",
        detail:
          "After confirmation the participant receives entry to their space in the system.",
        ctaLabel: "Visit CEEA",
        ctaHref: "https://ceea.org.pl",
        ctaExternal: true,
        ctaLabel2: "Open participant portal",
        ctaHref2: "https://panel.ceea.org.pl",
      },
      {
        id: "portal",
        step: "06",
        label: "Portal",
        headline: "Entering the participant space.",
        detail:
          "The portal is where assigned courses and the next steps of participation become visible.",
        ctaLabel: "Open participant portal",
        ctaHref: "https://panel.ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "materials",
        step: "07",
        label: "Materials",
        headline: "Materials stay with the course.",
        detail:
          "PDFs, video and presentations wait in the same system — no hunting outside the path.",
        ctaLabel: "Open participant portal",
        ctaHref: "https://panel.ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "certificate",
        step: "08",
        label: "Certificate",
        headline: "A certificate closes the path of participation.",
        detail:
          "After completing the course the certificate appears in the ecosystem beside materials and enrolment.",
        ctaLabel: "Open participant portal",
        ctaHref: "https://panel.ceea.org.pl",
        ctaExternal: true,
      },
      {
        id: "admin",
        step: "09",
        label: "Administration",
        headline: "The administrator sees the whole run.",
        detail:
          "Courses, participants, access, materials and certificates — one back-office view for organisers.",
        ctaLabel: "Open admin panel",
        ctaHref: "https://panel.ceea.org.pl/ceea-poznan-admin",
        ctaExternal: true,
      },
      {
        id: "unite",
        step: "10",
        label: "Together",
        headline: "The ecosystem comes together again.",
        detail:
          "The participant path and the admin view return to the same system map.",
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
