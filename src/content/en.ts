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
    labels: {
      problem: "Problem",
      solution: "Solution",
      result: "Result",
    },
    items: [
      {
        id: "ceea",
        kind: "ceea",
        product: "CEEA Platform",
        problem:
          "Events, sign-ups, access and admin lived in scattered tools. The team lost time switching — there was no single system.",
        solution:
          "I built CEEA Platform: the operating panel for the Open University — events, access and community in one place.",
        result:
          "One calm entry point. The team runs the next event from one system instead of firefighting five.",
        visualAlt: "CEEA Platform — product preview",
        visualGap: "Product preview coming",
        proofAlt: "CEEA Platform — proof in use",
        proofGap: "Visual proof coming",
      },
      {
        id: "participant",
        kind: "participant",
        product: "Participant Space",
        problem:
          "Participants had to guess how to get into a course — links, passwords, friction before learning even started.",
        solution:
          "I built Participant Space with trusted access (magic-link / secure entry) so joining feels obvious.",
        result:
          "People enter and take part without thinking about the door. Complexity stays on the system side.",
        visualAlt: "Participant Space — product preview",
        visualGap: "Product preview coming",
        proofAlt: "Participant Space — proof in use",
        proofGap: "Visual proof coming",
      },
      {
        id: "ai",
        kind: "ai",
        product: "AI Workflow",
        problem:
          "Repetitive work around education and processes ate hours that should go to people and decisions.",
        solution:
          "I built AI Workflow — automation where it actually shortens the path, not where it only looks modern.",
        result:
          "Less copy-paste busywork. People keep attention for judgment and decisions.",
        visualAlt: "AI Workflow — product preview",
        visualGap: "Product preview coming",
        proofAlt: "AI Workflow — proof in use",
        proofGap: "Visual proof coming",
      },
      {
        id: "bug",
        kind: "bug",
        product: "Bug Reporter",
        problem:
          "Feedback and bugs died in chat threads. Experiments had no short loop from signal to fix.",
        solution:
          "I built Bug Reporter — a small tool to capture, ship and learn from real reports fast.",
        result:
          "A faster loop: build → watch → keep or kill. An idea stays only if it earns it.",
        visualAlt: "Bug Reporter — product preview",
        visualGap: "Product preview coming",
        proofAlt: "Bug Reporter — proof in use",
        proofGap: "Visual proof coming",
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
