import type { Content } from "./types";

export const en: Content = {
  locale: "en",
  seo: {
    title: "Karol Znojkiewicz — Education, technology & experiences",
    description:
      "Founder of CEEA. Developer, designer, AI builder. Crafting education, technology and memorable digital experiences. Based in Poznań and Almere.",
  },
  nav: {
    homeAria: "Karol Znojkiewicz — home",
    journey: "Journey",
    projects: "Work",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    langLabel: "PL",
    langAria: "Przełącz na polski",
  },
  hero: {
    name: "Karol Znojkiewicz",
    headline: "Building education, technology and experiences.",
    keywords: [
      "Developer",
      "Founder",
      "Designer",
      "Educator",
      "AI Builder",
    ],
    roles: [
      "Founder of CEEA.",
      "Developer.",
      "Designer.",
      "AI Builder.",
    ],
    scroll: "Scroll to enter",
    scrollAria: "Scroll to begin the experience",
    portraitAlt: "Portrait of Karol Znojkiewicz",
  },
  story: {
    kicker: "Thread",
    beats: [
      {
        id: "clarity",
        lines: ["Clarity over noise.", "Systems that feel inevitable."],
      },
      {
        id: "craft",
        lines: ["Craft in the details.", "Speed without compromise."],
      },
      {
        id: "people",
        lines: ["Built for people,", "not only screens."],
      },
    ],
  },
  journey: {
    kicker: "Chapters",
    title: "Chapters,",
    subtitle: "not a résumé.",
    beats: [
      {
        label: "Founding",
        title: "CEEA",
        detail:
          "An education brand with weight — events, community, and a digital presence that carries the room.",
      },
      {
        label: "Product",
        title: "Secure access",
        detail:
          "Authentication made calm. Complexity folded into an interface people trust without thinking.",
      },
      {
        label: "Experience",
        title: "Participant space",
        detail:
          "Magic-link journeys that remove friction from live events — no passwords, no ceremony.",
      },
      {
        label: "Now",
        title: "AI + systems",
        detail:
          "Generative tools paired with deliberate visual systems and performance that stays invisible.",
      },
    ],
  },
  projects: {
    kicker: "Work",
    title: "Work that holds the light",
    hoverHint: "Move to explore",
    items: [
      {
        number: "01",
        title: "CEEA Poznań",
        type: "Conference site",
        year: "Ongoing",
        description:
          "A clear event site that organises a rich programme and helps participants reach the essentials quickly.",
        tags: ["React", "Gatsby", "GraphQL"],
      },
      {
        number: "02",
        title: "Admin Panel TOTP",
        type: "Web app",
        year: "2024",
        description:
          "A secure access-management tool. Complex technical process translated into a calm, understandable interface.",
        tags: ["React", "TOTP", "REST API"],
      },
      {
        number: "03",
        title: "Participant Panel",
        type: "Event platform",
        year: "2024",
        description:
          "A comfortable participant space with magic-link login — no passwords, no extra steps, no friction.",
        tags: ["Magic link", "React", "UX"],
      },
    ],
  },
  contact: {
    statement: "Let's build something memorable.",
    lead: "A few words about your idea is enough. Clear reply — usually within one business day.",
    email: "pomoc@karolznojkiewicz.pl",
    phone: "+48 534 814 344",
    phoneHref: "tel:+48534814344",
    locations: "Poznań & Almere",
    nameLabel: "Name",
    namePlaceholder: "What’s your name?",
    emailLabel: "Email",
    emailPlaceholder: "you@email.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell me briefly about your project...",
    submit: "Send message",
    mailSubject: (name) => `Message from ${name}`,
    mailBody: (message, email) => `${message}\n\nReply-to: ${email}`,
  },
  footer: {
    rights: `© ${new Date().getFullYear()} Karol Znojkiewicz`,
    top: "Back to light ↑",
  },
};
