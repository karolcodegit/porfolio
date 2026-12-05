export type Locale = "pl" | "en";

export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
};

export type Content = {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  nav: {
    homeAria: string;
    about: string;
    projects: string;
    tools: string;
    contact: string;
    menu: string;
    close: string;
    langLabel: string;
    langAria: string;
  };
  hero: {
    eyebrow: string;
    firstName: string;
    lastName: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
    scrollAria: string;
  };
  portrait: {
    kicker: string;
    statementBefore: string;
    statementEm: string;
    statementAfter: string;
    captionLine1: string;
    captionLine2: string;
    imageAlt: string;
  };
  about: {
    kicker: string;
    locations: string;
    titleLine1: string;
    titleBeforeEm: string;
    titleEm: string;
    titleAfter: string;
    p1: string;
    p2: string;
  };
  projects: {
    kicker: string;
    title: string;
    items: Project[];
  };
  tools: {
    kicker: string;
    side: string;
    title: string;
    items: string[];
  };
  contact: {
    kicker: string;
    titleBefore: string;
    titleEm: string;
    lead: string;
    email: string;
    phone: string;
    phoneHref: string;
    locations: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    mailSubject: (name: string) => string;
    mailBody: (message: string, email: string) => string;
  };
  footer: {
    rights: string;
    top: string;
  };
};
