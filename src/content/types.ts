export type Locale = "pl" | "en";

export type Thought = {
  id: string;
  text: string;
};

export type RoomSceneKind =
  | "identity"
  | "reveal"
  | "feature"
  | "feature2"
  | "experience"
  | "outcome"
  | "statement";

export type RoomScene = {
  id: string;
  kind: RoomSceneKind;
  /** Main line — product-forward, never case-study labels. */
  title: string;
  /** Short supporting line. */
  body?: string;
  /** Real screenshot only when it exists. */
  visualSrc?: string;
  visualAlt?: string;
  /** Show cinematic product-hero frame (no fake UI). */
  heroFrame?: boolean;
};

export type Room = {
  id: string;
  kind: "ceea" | "participant" | "ai" | "bug";
  product: string;
  scenes: RoomScene[];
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
