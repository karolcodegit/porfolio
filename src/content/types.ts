export type Locale = "pl" | "en";

export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  year: string;
};

export type JourneyBeat = {
  label: string;
  title: string;
  detail: string;
};

export type StoryBeat = {
  id: string;
  lines: string[];
};

export type Content = {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  nav: {
    homeAria: string;
    journey: string;
    projects: string;
    contact: string;
    menu: string;
    close: string;
    langLabel: string;
    langAria: string;
  };
  hero: {
    name: string;
    headline: string;
    /** Orbiting identity keywords in the hero sequence. */
    keywords: string[];
    roles: string[];
    scroll: string;
    scrollAria: string;
    portraitAlt: string;
  };
  story: {
    kicker: string;
    beats: StoryBeat[];
  };
  journey: {
    kicker: string;
    title: string;
    subtitle: string;
    beats: JourneyBeat[];
  };
  projects: {
    kicker: string;
    title: string;
    hoverHint: string;
    items: Project[];
  };
  contact: {
    statement: string;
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
