export interface IDictionary {
  site: {
    name: string;
    tagline: string;
    /** 홈의 검색 제목. 사이트 이름 앞에 붙는다. */
    title: string;
    description: string;
    keywords: string[];
  };
  nav: {
    primary: string;
    languages: string;
    home: string;
    check: string;
    simulator: string;
    examples: string;
    learn: string;
    defense: string;
    skills: string;
    forum: string;
    github: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
  };
  home: {
    aboutHeading: string;
    aboutBody: string[];
    contact: string;
    intentHeading: string;
    intentBody: string[];
    scenariosHeading: string;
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
