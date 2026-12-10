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
  eyebrow?: string;
  /** One message for this scroll beat. */
  title: string;
  /** One short, factual line that explains this scene. */
  detail: string;
  /** Verified capabilities shown as a concise feature list. */
  capabilities?: string[];
  /** Real project areas shown as a neutral schematic, never a fake UI. */
  visualLabels?: string[];
  /** Real screenshot only when it exists — easy swap via content. */
  visualSrc?: string;
  visualAlt?: string;
  /** A composed visual object built from verified project imagery. */
  visualMode?:
    | "ceea-object"
    | "ceea-website"
    | "ceea-participant"
    | "ceea-admin";
  /** Show device mockup / neutral placeholder frame. */
  heroFrame?: boolean;
  /** Optional in-scene CTA (e.g. 3D showcase). */
  ctaLabel?: string;
  ctaHref?: string;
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
    /** Process story beats — how Karol approaches problems (not biography). */
    scenes: Array<{
      id: "problem" | "understanding" | "system" | "automation" | "ai" | "result";
      step: string;
      label: string;
      headline: string;
      detail: string;
    }>;
  };
  /** Homepage CEEA chapter — system architecture journey (diagram-first). */
  ceeaChapter: {
    eyebrow: string;
    product: string;
    ecosystemLinkLabel: string;
    ecosystemLinkHref: string;
    /** Domain nodes shown on the ecosystem diagram. */
    nodes: {
      courses: string;
      participants: string;
      materials: string;
      certificates: string;
      administration: string;
      access: string;
    };
    openProjectLabel: string;
    /** Labels for the participant progress rail (scenes 3–8). */
    journeySteps: string[];
    /** Abstract course-card titles (no invented real course names). */
    courseCards: string[];
    finalLinksLabel: string;
    scenes: Array<{
      id:
        | "ecosystem"
        | "flow"
        | "discover"
        | "register"
        | "access"
        | "portal"
        | "materials"
        | "certificate"
        | "admin"
        | "unite";
      step: string;
      label: string;
      headline: string;
      detail: string;
      ctaLabel?: string;
      ctaHref?: string;
      ctaExternal?: boolean;
      /** Optional secondary product CTA shown in-scene. */
      ctaLabel2?: string;
      ctaHref2?: string;
    }>;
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
