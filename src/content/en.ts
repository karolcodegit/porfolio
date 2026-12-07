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
    prelude: "Four evidence rooms — not a project grid.",
    items: [
      {
        id: "foundations",
        kind: "foundations",
        story:
          "Few people see this place.\n\nBut this is where most of the things begin\nthat later just work.",
        visualAlt: "CEEA panel — system screenshot",
        visualGap: "CEEA panel screenshot — coming (no stock stand-ins).",
        achievement: "CEEA panel — the operating system for the Open University.",
        impact:
          "One quiet entry point instead of scattered tools around every event.",
        label: "CEEA · Foundations",
      },
      {
        id: "automation",
        kind: "automation",
        story:
          "If a participant has to wonder\nhow to get into a course,\n\nthe system has failed.",
        visualAlt: "Access automation — screenshot",
        visualGap: "Automation / secure access screen — coming.",
        achievement: "Secure access and Participant space.",
        impact:
          "Entry and participation without friction — complexity stays on the system side.",
        label: "Automation",
      },
      {
        id: "ai",
        kind: "ai",
        story:
          "I don’t ship AI\njust to have AI.\n\nI ship it when\nit actually helps.",
        visualAlt: "AI solution in use — screenshot",
        visualGap: "AI-in-practice screen — coming.",
        achievement: "Practical AI around education and process work.",
        impact:
          "Less repetitive work — more attention on what still needs a human.",
        label: "AI",
      },
      {
        id: "experiments",
        kind: "experiments",
        story:
          "I don’t get attached to ideas.\n\nI get attached to what\nthey taught me.",
        visualAlt: "Bug Reporter — experiment screenshot",
        visualGap: "Bug Reporter screenshot — coming.",
        achievement: "Bug Reporter and other small tools that test a hypothesis.",
        impact: "A fast loop: build → watch → keep or kill.",
        label: "Experiments",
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
    statement:
      "If you’re building something interesting,\nhave a problem to solve\nor just want to talk,\n\nwrite.",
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
