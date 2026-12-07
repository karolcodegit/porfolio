export type Locale = "pl" | "en";

export type Thought = {
  id: string;
  text: string;
};

export type RoomSceneKind =
  | "identity"
  | "problem"
  | "why"
  | "solution"
  | "product"
  | "feature"
  | "outcome"
  | "takeaway";

export type RoomScene = {
  id: string;
  kind: RoomSceneKind;
  /** Small beat label (Problem / Why / …). Optional for identity. */
  eyebrow?: string;
  /** Main line for the scene. */
  title: string;
  /** Optional supporting sentence. */
  body?: string;
  /** Real asset only — never a fake preview. */
  visualSrc?: string;
  visualAlt?: string;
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
