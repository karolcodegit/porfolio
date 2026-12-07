import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  seo: {
    title: "Karol Znojkiewicz — systems, automation, AI",
    description:
      "I build systems, automation and AI solutions for education. CEEA panels, access flows, experiments — Poznań & Almere.",
  },
  nav: {
    homeAria: "Karol — begin",
    thoughts: "Thoughts",
    rooms: "Rooms",
    invite: "Write",
    menu: "Menu",
    close: "Close",
    langLabel: "PL",
    langAria: "Przełącz na polski",
  },
  hero: {
    name: "Karol Znojkiewicz",
    sentence:
      "I build systems, automation and AI solutions for education.\n\nMost often where someone says:\n“this could be done better.”",
    scroll: "Continue",
    scrollAria: "Scroll to see how I think and what I’ve built",
    portraitAlt: "Portrait of Karol Znojkiewicz",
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
  thesis: {
    text: "I don’t build technology for technology. I build systems that help people focus on what matters.",
  },
  rooms: {
    anchor: "Rooms",
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Platform",
        scenes: [
          {
            id: "ceea-id",
            kind: "identity",
            title: "CEEA Platform",
            body: "The operating panel for the Open University.",
            heroFrame: true,
          },
          {
            id: "ceea-reveal",
            kind: "reveal",
            title: "One system. The whole event.",
            body: "From sign-ups to access — in one place.",
            heroFrame: true,
          },
          {
            id: "ceea-f1",
            kind: "feature",
            title: "A calm entry point.",
            body: "The team starts the day in one panel, not five tabs.",
            heroFrame: true,
          },
          {
            id: "ceea-f2",
            kind: "feature2",
            title: "Events, access, community.",
            body: "Operations that used to live apart meet here.",
            heroFrame: true,
          },
          {
            id: "ceea-ux",
            kind: "experience",
            title: "Work without tool-switching.",
            body: "Less hopping. More running the event.",
            heroFrame: true,
          },
          {
            id: "ceea-out",
            kind: "outcome",
            title: "The next event from one system.",
            heroFrame: true,
          },
          {
            id: "ceea-end",
            kind: "statement",
            title: "The system disappears. The work stays.",
          },
        ],
      },
      {
        id: "participant",
        kind: "participant",
        product: "Participant Space",
        scenes: [
          {
            id: "ps-id",
            kind: "identity",
            title: "Participant Space",
            body: "The space where a participant simply walks in.",
            heroFrame: true,
          },
          {
            id: "ps-reveal",
            kind: "reveal",
            title: "Entry without guessing.",
            body: "The door is obvious. The locks stay in the system.",
            heroFrame: true,
          },
          {
            id: "ps-f1",
            kind: "feature",
            title: "Trusted access.",
            body: "Magic-link and secure entry — no emergency manual.",
            heroFrame: true,
          },
          {
            id: "ps-f2",
            kind: "feature2",
            title: "Participation from the first screen.",
            body: "You join and you’re in — not in a login queue.",
            heroFrame: true,
          },
          {
            id: "ps-ux",
            kind: "experience",
            title: "Zero friction before learning.",
            body: "Attention stays on the content, not the password.",
            heroFrame: true,
          },
          {
            id: "ps-out",
            kind: "outcome",
            title: "People enter and take part.",
            heroFrame: true,
          },
          {
            id: "ps-end",
            kind: "statement",
            title: "If someone thinks about the door — the door failed.",
          },
        ],
      },
      {
        id: "ai",
        kind: "ai",
        product: "AI Workflow",
        scenes: [
          {
            id: "ai-id",
            kind: "identity",
            title: "AI Workflow",
            body: "Automation that shortens real work.",
            heroFrame: true,
          },
          {
            id: "ai-reveal",
            kind: "reveal",
            title: "AI in the process — not on a slide.",
            body: "Where the path from question to answer is too long.",
            heroFrame: true,
          },
          {
            id: "ai-f1",
            kind: "feature",
            title: "Cutting repetitive steps.",
            body: "Copy-paste and manual grind get out of the way.",
            heroFrame: true,
          },
          {
            id: "ai-f2",
            kind: "feature2",
            title: "Measured by outcome, not by a demo.",
            body: "Only what actually saves time stays.",
            heroFrame: true,
          },
          {
            id: "ai-ux",
            kind: "experience",
            title: "Humans return to decisions.",
            body: "The system takes busywork. You take judgment.",
            heroFrame: true,
          },
          {
            id: "ai-out",
            kind: "outcome",
            title: "More attention. Less manual grind.",
            heroFrame: true,
          },
          {
            id: "ai-end",
            kind: "statement",
            title: "AI when it helps.",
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
            body: "A small tool. A fast loop.",
            heroFrame: true,
          },
          {
            id: "bug-reveal",
            kind: "reveal",
            title: "The signal doesn’t die in chat.",
            body: "A report lands where you can act on it.",
            heroFrame: true,
          },
          {
            id: "bug-f1",
            kind: "feature",
            title: "Catch the issue fast.",
            body: "From noticing to a report — without ceremony.",
            heroFrame: true,
          },
          {
            id: "bug-f2",
            kind: "feature2",
            title: "Loop: build → watch → keep or kill.",
            body: "An experiment teaches — or disappears.",
            heroFrame: true,
          },
          {
            id: "bug-ux",
            kind: "experience",
            title: "Feedback returns to the product.",
            body: "Not to a thread that dies by evening.",
            heroFrame: true,
          },
          {
            id: "bug-out",
            kind: "outcome",
            title: "An idea stays only if it earns it.",
            heroFrame: true,
          },
          {
            id: "bug-end",
            kind: "statement",
            title: "I learn by building. I delete the rest.",
          },
        ],
      },
    ],
  },

  now: {
    anchor: "Now",
    title: "Right now:",
    lead: "",
    notes: [
      {
        id: "n1",
        text: "→ simplifying CEEA systems",
      },
      {
        id: "n2",
        text: "→ checking where AI actually saves time",
      },
      {
        id: "n3",
        text: "→ building a few small things\nthat might grow into something bigger",
      },
    ],
  },
  invite: {
    anchor: "Write",
    statement: "Got an idea,\na problem,\nor a question?\n\nWrite.",
    lead: "A few honest sentences are enough. I’ll answer like a person.",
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
    submit: "Send it to me",
    mailSubject: (name) => `Message from ${name}`,
    mailBody: (message, email) => `${message}\n\nReply-to: ${email}`,
  },
  footer: {
    rights: `© ${new Date().getFullYear()} Karol Znojkiewicz`,
    top: "Back to the beginning ↑",
  },
};
