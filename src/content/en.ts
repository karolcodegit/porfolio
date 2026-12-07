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
    headline: "I build things that make a difference.",
    supporting: "Systems. Automation. Technology.",
    scroll: "Scroll",
    scrollAria: "Scroll to continue",
    portraitAlt: "Portrait of Karol Znojkiewicz",
  },
  about: {
    anchor: "About",
    headline: "I believe technology should make things simpler.",
    paragraphs: [
      "I design systems, automation and new technology — from ideas to working products.",
      "The point is to make work easier, so people can focus on what matters.",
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
            title: "CEEA Digital Ecosystem",
            heroFrame: true,
          },
          {
            id: "ceea-reveal",
            kind: "reveal",
            title: "One ecosystem. Multiple possibilities.",
            heroFrame: true,
          },
          {
            id: "ceea-web",
            kind: "feature",
            title: "Public website. The front door.",
            heroFrame: true,
          },
          {
            id: "ceea-panels",
            kind: "feature2",
            title: "Operational and administrative panels.",
            heroFrame: true,
          },
          {
            id: "ceea-end",
            kind: "statement",
            title: "One connected whole.",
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
            heroFrame: true,
          },
          {
            id: "bug-reveal",
            kind: "reveal",
            title: "Every issue deserves attention.",
            heroFrame: true,
          },
          {
            id: "bug-f1",
            kind: "feature",
            title: "Independent reporting for website errors.",
            heroFrame: true,
          },
          {
            id: "bug-end",
            kind: "statement",
            title: "The signal reaches the product.",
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
            heroFrame: true,
          },
          {
            id: "ai-reveal",
            kind: "reveal",
            title: "Less repetitive work. More possibilities.",
            heroFrame: true,
          },
          {
            id: "ai-f1",
            kind: "feature",
            title: "Real experiments in the process.",
            heroFrame: true,
          },
          {
            id: "ai-end",
            kind: "statement",
            title: "Where AI actually saves time.",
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
