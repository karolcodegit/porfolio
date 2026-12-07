export type Locale = "pl" | "en";

export type Thought = {
  id: string;
  text: string;
};

export type Room = {
  id: string;
  kind: "foundations" | "automation" | "ai" | "experiments";
  /** Story first — human context before proof. */
  story: string;
  /** Alt text for the evidence visual (or placeholder). */
  visualAlt: string;
  /** Real screenshot path when available; omit for honest gap. */
  visualSrc?: string;
  /** Shown when visualSrc is missing — never fake stock. */
  visualGap: string;
  achievement: string;
  impact: string;
  /** Product / room label — last. */
  label: string;
};

export type NowNote = {
  id: string;
  text: string;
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
    rooms: string;
    invite: string;
    menu: string;
    close: string;
    langLabel: string;
    langAria: string;
  };
  hero: {
    name: string;
    /** Builder line(s) under the name — newlines allowed (pre-line). */
    sentence: string;
    scroll: string;
    scrollAria: string;
    portraitAlt: string;
  };
  thoughts: {
    anchor: string;
    items: Thought[];
  };
  thesis: {
    text: string;
  };
  rooms: {
    anchor: string;
    prelude: string;
    items: Room[];
  };
  now: {
    anchor: string;
    title: string;
    lead: string;
    notes: NowNote[];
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
};
