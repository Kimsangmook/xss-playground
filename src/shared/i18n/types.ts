export interface IDictionary {
  site: {
    name: string;
    tagline: string;
    description: string;
    keywords: string[];
  };
  nav: {
    primary: string;
    languages: string;
    home: string;
    simulator: string;
    examples: string;
    learn: string;
    forum: string;
    github: string;
    openMenu: string;
    closeMenu: string;
  };
  home: {
    aboutHeading: string;
    aboutBody: string[];
    contact: string;
    intentHeading: string;
    intentBody: string[];
    threatsHeading: string;
    threatsIntro: string;
    threats: { title: string; body: string }[];
    sanitizationHeading: string;
    sanitizationIntro: string;
    sanitizationCards: { title: string; body: string }[];
    sanitizationLinksHeading: string;
    sanitizationLinks: { label: string; href: string }[];
    referencesHeading: string;
    references: { label: string; href: string }[];
    scenariosHeading: string;
    howToUseHeading: string;
    howToUseSteps: string[];
    contributingHeading: string;
    contributingBody: string[];
    contributingLinks: { label: string; href: string }[];
  };
  scenarioPage: {
    sandboxMatrix: string;
    policy: string;
    expectedResult: string;
    noSandbox: string;
    scriptsOnly: string;
    fullSandbox: string;
    sopBlocks: string;
    works: string;
    blocked: string;
    partial: string;
    actions: string;
    explanation: string;
    embedSnippet: string;
    embeddedBadge: string;
    htmlSurfaceTitle: string;
    domSurfaceTitle: string;
    surfaceDescription: string;
    copySnippet: string;
  };
  categories: Record<string, string>;
}
