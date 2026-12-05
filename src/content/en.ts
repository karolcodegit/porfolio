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
    sentence: "I build systems, automation and AI solutions for education.",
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
        text: "A system should disappear so the work can stay.",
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
          "I start with the foundation: a panel that holds conference, community, and access in one calm system.",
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
          "I hide the complexity of access and participation so people never have to think about it.",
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
          "I ship AI where it lifts real work — not where it only looks modern.",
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
          "I keep experiments that teach people and systems — I delete the rest.",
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
    title: "What I’m building now",
    lead: "A notebook of active work — not a marketing roadmap.",
    notes: [
      {
        id: "n1",
        text: "CEEA systems — a quieter panel, less manual work around events.",
      },
      {
        id: "n2",
        text: "AI in practice — only where it shortens the path from problem to answer.",
      },
      {
        id: "n3",
        text: "New ideas in sketch — small experiments before anything earns a product name.",
      },
    ],
  },
  invite: {
    anchor: "Write",
    statement: "If you’re building something similar — write to me.",
    lead: "A few honest sentences are enough. I’ll answer like a person.",
    email: "pomoc@karolznojkiewicz.pl",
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
