import { SITE } from "./site";

const locationsLine = SITE.locations
  .map((l) => `${l.city}, ${l.countryEn}`)
  .join(" · ");

export const en = {
  locale: "en",
  path: "/en/",
  alternatePath: "/",
  seo: {
    title: `Karol Znojkiewicz — React & Gatsby Developer | Poznań & Almere`,
    description: `I build fast, responsive sites with React and Gatsby. Over ${SITE.yearsExperience} years of experience. Portfolio includes CEEA Poznań. Based in Poznań and Almere.`,
  },
  nav: {
    about: "About",
    projects: "Work",
    stack: "Stack",
    contact: "Contact",
    langLabel: "PL",
    langAria: "Przełącz na polski",
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  hero: {
    brand: SITE.name,
    lead: "React & Gatsby developer. Sites that balance aesthetics with performance.",
    ctaPrimary: "See selected work",
    ctaSecondary: "Get in touch",
    greeting: "Hi — glad you’re here.",
  },
  reveal: {
    label: "From code to form",
    text: "Scroll further and meet the person behind the projects — in motion, not just on a card.",
  },
  about: {
    title: "Code and balance",
    paragraphs: [
      `I’m a developer with over ${SITE.yearsExperience} years building websites. I specialize in React and Gatsby: dynamic, responsive interfaces that look sharp and work well.`,
      "Away from the screen I run, walk, and cycle. That balance keeps problem-solving fresh and focus clear at work.",
    ],
    fact: `Over ${SITE.yearsExperience} years building websites`,
  },
  projects: {
    title: "Selected work",
    lead: "Projects that show how I work — from a public site to secure panels.",
    items: [
      {
        title: "CEEA Poznań",
        description:
          "Training centre site (anaesthesiology & intensive care): course management, participant registration, edition archive.",
      },
      {
        title: "CEEA Admin Panel",
        description:
          "Admin panel with TOTP login (Microsoft Authenticator): courses, materials, participants; Airtable sync.",
      },
      {
        title: "CEEA Participant Panel",
        description:
          "Material access via magic link — no password: course list and educational resources.",
      },
    ],
  },
  stack: {
    title: "Tools I use daily",
    lead: "The stack I ship with in production.",
    items: SITE.stack,
  },
  contact: {
    title: "Let’s talk",
    lead: "Have a project in mind? Email or call.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    locations: locationsLine,
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
      success: "Message sent. I’ll get back to you soon.",
      error: "Couldn’t send. Try again or email me directly.",
      mailtoFallback: "Email me",
      callFallback: "Call",
    },
  },
  footer: {
    rights: `© ${new Date().getFullYear()} ${SITE.name}`,
  },
  portraitAlt: `${SITE.name} — portrait`,
};
