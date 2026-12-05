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
    kicker: "The thread",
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
    kicker: "Career in space",
    title: "A path through ideas,",
    subtitle: "not a line on a résumé.",
    beats: [
      {
        label: "Founding",
        title: "CEEA",
        detail:
          "Building an education brand — events, community, and digital presence that carries weight.",
      },
      {
        label: "Product",
        title: "Secure access",
        detail:
          "Turning complex authentication into calm interfaces people trust.",
      },
      {
        label: "Experience",
        title: "Participant platforms",
        detail:
          "Magic-link journeys and spaces that remove friction from live events.",
      },
      {
        label: "Now",
        title: "AI + design systems",
        detail:
          "Pairing generative tools with deliberate visual systems and performance.",
      },
    ],
  },
  projects: {
    kicker: "Selected work",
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
