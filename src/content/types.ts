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
  /** One message for this scroll beat. */
  title: string;
  /** Real screenshot only when it exists — easy swap via content. */
  visualSrc?: string;
  visualAlt?: string;
  /** Show device mockup / neutral placeholder frame. */
  heroFrame?: boolean;
};

export type Room = {
  id: string;
  kind: "ceea" | "bug" | "ai";
  product: string;
  scenes: RoomScene[];
};

export type NowNote = {
  id: string;
  text: string;
};

export type CeeaEcosystemBeat = {
  id: string;
  /** 0–1 scroll progress where this beat peaks. */
  at: number;
  label: string;
  title: string;
  body: string;
};

export type CeeaEcosystemContent = {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  skipToSite: string;
  backToSite: string;
  langLabel: string;
  langAria: string;
  scrollHint: string;
  reducedMotionTitle: string;
  reducedMotionBody: string;
  /** Screen-reader / text alternative for the 3D experience. */
  textAlternative: string;
  canvasAria: string;
  beats: CeeaEcosystemBeat[];
};

export type Content = {
  locale: Locale;
  seo: {
    title: string;
    description: string;
  };
  nav: {
    homeAria: string;
    home: string;
    about: string;
    projects: string;
    thoughts: string;
    contact: string;
    menu: string;
    close: string;
    langLabel: string;
    langAria: string;
  };
  hero: {
    name: string;
    headline: string;
    supporting: string;
    scroll: string;
    scrollAria: string;
    portraitAlt: string;
  };
  about: {
    anchor: string;
    headline: string;
    paragraphs: string[];
  };
  rooms: {
    anchor: string;
    items: Room[];
  };
  thoughts: {
    anchor: string;
    items: Thought[];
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
