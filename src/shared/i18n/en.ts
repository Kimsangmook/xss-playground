import type { IDictionary } from "./types";

export const en: IDictionary = {
  site: {
    name: "XSS Playground",
    tagline: "XSS data flows and defense scenarios",
    description:
      "An open playground for learning stored, reflected, and DOM-based XSS data flows and rendering defenses through simulations.",
    keywords: [
      "XSS testing",
      "iframe security",
      "web security",
      "postMessage validation",
      "CSP",
      "sandbox",
      "DOM XSS",
      "security training",
    ],
  },
  nav: {
    primary: "Main navigation",
    languages: "Language",
    home: "Home",
    simulator: "Simulator",
    examples: "Scenarios",
    learn: "Learn",
    skills: "Skill",
    forum: "Forum",
    github: "GitHub",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to content",
  },
  home: {
    aboutHeading: "About",
    aboutBody: [
      "I’m Sangmook Kim, a frontend developer. I built this playground to help developers trace XSS data flows and study rendering defenses.",
      "In the simulator, attack code really runs inside an isolated iframe, and you can change the output position and defense to compare the results.",
    ],
    contact: "Contact",
    intentHeading: "Project intent",
    intentBody: [
      "Embed scenarios show simulated outcomes in a log when you select an action. Some scenarios let you open an internal destination preview.",
      "The default iframe sandbox allows script execution so the simulation interface can run.",
    ],
    scenariosHeading: "Scenarios",
    contributingHeading: "Contributing (Issues / PRs)",
    contributingBody: [
      "This project is source-available, not open-source. The code is public for review and contributions, but forking the project to run a separate deployment, mirror, or commercial service is not permitted.",
      "Ideas, bug reports, translation fixes, and new scenarios are welcome. Open an Issue first; if the change is accepted in principle you can be added as a collaborator and push a branch directly to this repository instead of a long-lived fork.",
      "Full policy lives in LICENSE and CONTRIBUTING.md.",
    ],
    contributingLinks: [
      {
        label: "Open an Issue",
        href: "https://github.com/Kimsangmook/xss-playground/issues/new/choose",
      },
      {
        label: "Pull Requests",
        href: "https://github.com/Kimsangmook/xss-playground/pulls",
      },
      {
        label: "CONTRIBUTING.md",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/CONTRIBUTING.md",
      },
      {
        label: "LICENSE",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/LICENSE",
      },
    ],
  },
  scenarioPage: {
    sandboxMatrix: "Behavior by sandbox policy",
    policy: "Policy",
    expectedResult: "Expected result",
    noSandbox: "No sandbox",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (strictest)',
    sopBlocks:
      "This scenario is blocked directly by Same-Origin Policy, independent of sandbox.",
    works: "works",
    blocked: "blocked",
    partial: "partial",
    actions: "Run",
    explanation: "Explanation",
    embedSnippet: "Embed snippet",
    embeddedBadge: "Embedded",
    htmlSurfaceTitle: "What to check in HTML output",
    domSurfaceTitle: "What to check in DOM updates",
    surfaceDescription:
      "This scenario tests how user input is rendered into HTML / DOM, not iframe sandbox behavior.",
    copySnippet: "Copy snippet",
  },
  categories: {
    html: "HTML injection",
    dom: "DOM XSS",
    protocol: "URL / protocol",
    context: "Context breakout",
    file: "File upload",
    content: "User content",
    navigation: "Navigation",
    communication: "Communication",
    exfil: "Exfiltration",
    phishing: "Phishing",
    delayed: "Delayed / chained",
    annoyance: "Disruption",
    probe: "Probe",
  },
};
