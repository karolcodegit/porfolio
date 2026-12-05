export type Locale = "pl" | "en";

export type Thought = {
  id: string;
  text: string;
};

export type Quote = {
  text: string;
};

export type Memory = {
  id: string;
  /** Discovery realm the visitor finds here. */
  realm: "education" | "startup" | "design" | "engineering" | "writing";
  realmLabel: string;
  /** First-person whisper that opens the scene. */
  whisper: string;
  title: string;
  body: string;
  /** Fleeting thought that flickers in the scene. */
  echo: string;
};

export type Content = {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  nav: {
    homeAria: string;
    thoughts: string;
    memories: string;
    invite: string;
    menu: string;
    close: string;
    langLabel: string;
    langAria: string;
  };
  hero: {
    name: string;
    /** First-person opening line under / instead of corporate headline. */
    greeting: string;
    headline: string;
    keywords: string[];
    roles: string[];
    scroll: string;
    scrollAria: string;
    portraitAlt: string;
  };
  thoughts: {
    /** Scene anchor label for nav only — not shown as section chrome. */
    anchor: string;
    items: Thought[];
  };
  quotes: Quote[];
  memories: {
    anchor: string;
    prelude: string;
    items: Memory[];
  };
  invite: {
    anchor: string;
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
  /** Compact project echoes still used by hero constellation strip targets. */
  projectEchoes: {
    number: string;
    title: string;
  }[];
};
