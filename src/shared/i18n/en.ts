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
    examples: "Examples",
    learn: "Learn",
    forum: "Forum",
    github: "GitHub",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  home: {
    copyReadyLabel: "Snippet",
    openDetails: "Open details and variants",
    aboutHeading: "About",
    aboutBody: [
      "I’m Sangmook Kim, a frontend developer. I built this playground to help developers trace XSS data flows and study rendering defenses.",
      "In the flow simulator, follow input through storage and rendering, then compare the text preview with the expected outcome.",
    ],
    contact: "Contact",
    intentHeading: "Project intent",
    intentBody: [
      "Embed scenarios show simulated outcomes in a log when you select an action. Some scenarios let you open an internal destination preview.",
      "The default iframe sandbox allows script execution so the simulation interface can run.",
    ],
    threatsHeading: "XSS threat map",
    threatsIntro:
      "Based on the Hacker101 CTF XSS Playground categories and PortSwigger Web Security Academy guidance, this project groups the risks you should test into these areas.",
    threats: [
      {
        title: "Reflected XSS",
        body: "Request data such as query strings, search terms, or error messages is immediately reflected into HTML without the right output encoding.",
      },
      {
        title: "Stored XSS",
        body: "Saved input such as comments, profiles, or document bodies is later rendered for other users as active content.",
      },
      {
        title: "DOM-based XSS",
        body: "Client-side code reads untrusted values from location, hash, postMessage, or storage and writes them into unsafe sinks like innerHTML or string-based timers.",
      },
      {
        title: "Filter / CSP bypass",
        body: "Event handlers, SVG/MathML, javascript: URLs, encodings, and template syntax can bypass weak blacklists or incomplete CSP rules.",
      },
      {
        title: "Account abuse",
        body: "Once script runs, it can act with the user's privileges, perform requests, manipulate the page, and access data the user can access.",
      },
      {
        title: "Phishing / exfiltration",
        body: "iframes, overlays, notifications, clipboard hooks, and postMessage can trick users into entering secrets or leak observable data out of the page.",
      },
    ],
    sanitizationHeading: "Practical Sanitization",
    sanitizationIntro:
      "If a product feature must accept HTML, do not rely on string replacement or blacklists. Pair context-aware output encoding with a tested sanitizer policy.",
    sanitizationCards: [
      {
        title: "DOMPurify",
        body: "DOMPurify is a widely used sanitizer for stripping executable risk from HTML, SVG, and MathML. Use it only where HTML is intentionally rendered, such as dangerouslySetInnerHTML, Markdown/MDX output, or rich text rendering.",
      },
      {
        title: "Node.js / SSR",
        body: "Server-side sanitization needs a DOM implementation. In Node.js, use DOMPurify with an up-to-date jsdom setup, and test that client and server allowlists do not drift apart.",
      },
      {
        title: "Policy documentation",
        body: "Record allowed tags, attributes, URL protocols/hosts, iframe sandbox, and CSP per feature. If another renderer mutates HTML after sanitization, the protection can be undone.",
      },
    ],
    sanitizationLinksHeading: "DOMPurify / sanitization resources",
    sanitizationLinks: [
      {
        label: "DOMPurify GitHub",
        href: "https://github.com/cure53/DOMPurify",
      },
      {
        label: "DOMPurify npm",
        href: "https://www.npmjs.com/package/dompurify",
      },
      {
        label: "DOMPurify on Node.js",
        href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
      },
      {
        label: "OWASP HTML Sanitization",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
      },
    ],
    referencesHeading: "References",
    references: [
      {
        label: "Hacker101 CTF write-ups",
        href: "https://github.com/8r0wn13/hacker101_ctf",
      },
      {
        label: "PortSwigger XSS overview",
        href: "https://portswigger.net/web-security/cross-site-scripting",
      },
      {
        label: "PortSwigger XSS cheat sheet",
        href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
      },
      {
        label: "PayloadsAllTheThings XSS",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
    ],
    scenariosHeading: "Scenarios",
    scenariosIntro:
      "Expand a category to see its scenario descriptions and snippets. Open a detail page to read about relevant browser behavior and defenses.",
    howToUseHeading: "How to use",
    howToUseSteps: [
      "Pick an example in the flow simulator and compare its input with the expected rendering outcome.",
      "Open a scenario to review its defenses. If it offers an embed simulation, select an action to view a simulated log.",
      "When embedding a demo in an isolated development environment, use the iframe’s default sandbox settings.",
    ],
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
    embedSnippetDescription:
      "This snippet uses the dedicated embed page. Paste it into your own service and check rendering or blocking behavior.",
    embeddedBadge: "EMBEDDED",
    htmlSurfaceTitle: "HTML payload check",
    domSurfaceTitle: "DOM sink check",
    surfaceDescription:
      "This scenario tests how user input is rendered into HTML / DOM, not iframe sandbox behavior.",
    sandboxPresetLabels: [
      "No sandbox (default behavior)",
      'sandbox="" (strictest)',
      'sandbox="allow-scripts"',
      'sandbox="allow-scripts allow-same-origin"',
      'sandbox="allow-scripts allow-top-navigation"',
      'sandbox="allow-scripts allow-forms allow-popups"',
    ],
    copySnippet: "Copy snippet",
    copied: "Copied!",
    copyFailed: "Copy failed",
    unrestrictedSandboxWarning:
      "The current snippet has no sandbox restrictions. Use it to observe behavior, not as a production default.",
  },
  categories: {
    html: "HTML Injection",
    dom: "DOM XSS",
    protocol: "URL / Protocol",
    context: "Context Breakout",
    file: "File Upload",
    content: "User Content",
    navigation: "Navigation",
    communication: "Communication",
    exfil: "Exfiltration",
    phishing: "Phishing",
    delayed: "Delayed / Chained",
    annoyance: "Annoyance",
    probe: "Probe",
  },
};
