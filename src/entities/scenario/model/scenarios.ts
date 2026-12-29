export interface IScenario {
  slug: string;
  /** 시나리오가 검증하는 주요 표면 */
  surface?: "iframe" | "html" | "dom";
  /** sandbox 미부착 상황에서 동작하는가 */
  noSandbox: "works" | "blocked" | "partial";
  /** sandbox="allow-scripts" 만 부착했을 때 */
  scriptsOnly: "works" | "blocked" | "partial";
  /** sandbox="" (빈 값, 가장 엄격) */
  fullSandbox: "works" | "blocked" | "partial";
  /** SOP 가 직접 막아주는 시나리오인가 */
  sopBlocks: boolean;
  category:
    | "navigation"
    | "communication"
    | "phishing"
    | "annoyance"
    | "probe"
    | "exfil"
    | "delayed"
    | "html"
    | "dom"
    | "protocol"
    | "context"
    | "file"
    | "content";
}

export interface IPayloadExample {
  label: string;
  value: string;
  note?: string;
}

export const SCENARIOS: IScenario[] = [
  {
    slug: "script-tag-injection",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "html",
  },
  {
    slug: "event-handler-attribute",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "html",
  },
  {
    slug: "javascript-url",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "protocol",
  },
  {
    slug: "svg-onload",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "html",
  },
  {
    slug: "dom-innerhtml-sink",
    surface: "dom",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "dom",
  },
  {
    slug: "js-context-breakout",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "context",
  },
  {
    slug: "css-context-injection",
    surface: "html",
    noSandbox: "partial",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "context",
  },
  {
    slug: "encoded-protocol-bypass",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "protocol",
  },
  {
    slug: "data-url-wrapper",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "protocol",
  },
  {
    slug: "markdown-link-xss",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "content",
  },
  {
    slug: "file-upload-preview-xss",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "file",
  },
  {
    slug: "profile-rendering-xss",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "content",
  },
  {
    slug: "blind-xss-workflow",
    surface: "html",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "delayed",
  },
  {
    slug: "top-redirect",
    noSandbox: "works",
    scriptsOnly: "blocked",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "navigation",
  },
  {
    slug: "post-message",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "communication",
  },
  {
    slug: "phishing-form",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "partial",
    sopBlocks: false,
    category: "phishing",
  },
  {
    slug: "auto-download",
    noSandbox: "works",
    scriptsOnly: "blocked",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "annoyance",
  },
  {
    slug: "popup-spam",
    noSandbox: "works",
    scriptsOnly: "blocked",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "annoyance",
  },
  {
    slug: "autoplay-media",
    noSandbox: "partial",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "annoyance",
  },
  {
    slug: "notification-permission",
    noSandbox: "partial",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "annoyance",
  },
  {
    slug: "clipboard-hijack",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "annoyance",
  },
  {
    slug: "fullscreen-overlay",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "partial",
    sopBlocks: false,
    category: "phishing",
  },
  {
    slug: "history-pollution",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "annoyance",
  },
  {
    slug: "sop-probe",
    noSandbox: "blocked",
    scriptsOnly: "blocked",
    fullSandbox: "blocked",
    sopBlocks: true,
    category: "probe",
  },
  {
    slug: "form-auto-submit",
    noSandbox: "works",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "communication",
  },
  {
    slug: "beacon-exfil",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "communication",
  },
  {
    slug: "csrf-image",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "works",
    sopBlocks: false,
    category: "communication",
  },
  {
    slug: "token-exfil",
    noSandbox: "partial",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "exfil",
  },
  {
    slug: "parent-message-listener-probe",
    noSandbox: "works",
    scriptsOnly: "works",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "probe",
  },
  {
    slug: "delayed-attack",
    noSandbox: "works",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "delayed",
  },
  {
    slug: "chained-attack",
    noSandbox: "works",
    scriptsOnly: "partial",
    fullSandbox: "blocked",
    sopBlocks: false,
    category: "delayed",
  },
];

export const findScenario = (slug: string) =>
  SCENARIOS.find(s => s.slug === slug);

export const ALL_CATEGORIES: IScenario["category"][] = [
  "html",
  "dom",
  "protocol",
  "context",
  "file",
  "content",
  "navigation",
  "communication",
  "exfil",
  "phishing",
  "delayed",
  "annoyance",
  "probe",
];
