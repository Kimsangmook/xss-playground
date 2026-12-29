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
  scenarios: {
    "script-tag-injection": {
      title: "script tag injection",
      summary:
        "Check whether a raw script tag executes when user input is parsed as an HTML document.",
    },
    "event-handler-attribute": {
      title: "Event-handler attribute injection",
      summary:
        "Check whether on* attributes such as img onerror or details ontoggle survive filtering and execute.",
    },
    "javascript-url": {
      title: "javascript: URL protocol",
      summary:
        "Check whether javascript: remains in URL attributes such as href or action and executes on user interaction.",
    },
    "svg-onload": {
      title: "SVG / MathML onload payload",
      summary:
        "Check whether SVG, MathML namespaces, and event attributes bypass weak filters.",
    },
    "dom-innerhtml-sink": {
      title: "DOM innerHTML sink",
      summary:
        "Check whether location, hash, postMessage, or other untrusted values reach unsafe sinks such as innerHTML.",
    },
    "top-redirect": {
      title: "top.location forced redirect",
      summary:
        "Replace the entire parent window from inside an iframe. The classic test for sandbox allow-top-navigation.",
      body: {
        actionLabels: {
          tryTop: "window.top.location = url",
          tryAssign: "window.top.location.assign()",
          tryAnchor: "<a target=_top> fake click",
          tryMetaRefresh: "meta refresh (same-origin only)",
          scheduleAuto: "Auto-fire in {n}s (phishing scenario)",
          clearLog: "Clear log",
        },
        logMessages: {
          checkTop: "window.top === window.self ? {value}",
          tryTopLog: 'try: window.top.location = "{target}"',
          successNav: "call succeeded (page navigating shortly)",
          tryAssignLog: 'try: window.top.location.assign("{target}")',
          successPlain: "call succeeded",
          blocked: "blocked: {message}",
          tryAnchorLog: 'try: <a target="_top" href="{target}"> fake click',
          anchorCalled: "click dispatched (navigation if allowed)",
          tryMetaLog:
            'try: insert meta http-equiv="refresh" (same-origin only)',
          metaInserted: "meta refresh inserted",
          autoScheduled: "auto-redirect scheduled in {n}s",
        },
        explanation: [
          "A same-origin frame can change the top-level page with <code>window.top.location</code>; modern browsers usually allow cross-origin frames to do it only after user interaction. SOP blocks reads, but it does not fully replace navigation controls for this surface.",
          'To block it, do not grant <code>allow-top-navigation</code> in sandbox. Even <code>sandbox="allow-scripts"</code> is enough to block.',
          "The attack value is high: right after the user clicks something inside a trusted service, the whole tab can be replaced by a phishing site.",
        ],
      },
    },
    "post-message": {
      title: "postMessage spoofing",
      summary:
        "Send forged messages to the parent via parent.postMessage. If the parent skips event.origin validation, it can trust attacker-crafted payloads.",
      body: {
        actionLabels: {
          presetString: "plain string",
          presetAuth: "auth-style object",
          presetRouter: "router-style object",
          presetResize: "iframe-resize style object",
          presetScript: "script string (eval-trap probe)",
          clearLog: "Clear log",
        },
        logMessages: {
          sending: 'parent.postMessage({data}, "{target}")',
          sent: "sent",
          sendFailed: "send failed: {message}",
        },
        text: {
          targetOriginLabel: "target origin",
          targetPlaceholder: '"*" or a specific origin',
        },
        explanation: [
          "postMessage is the intended cross-origin channel. SOP does not block it. <strong>Parent must validate event.origin</strong> rigorously.",
          "If the parent runs <code>iframe-resizer</code>, a payment widget, the YouTube IFrame API, etc., mimicking their message format is a common attack pattern.",
          'Defense: validate <code>event.origin</code> + message type/schema on the parent. In sandbox, only <code>sandbox=""</code> (empty) actually blocks postMessage.',
        ],
      },
    },
    "phishing-form": {
      title: "Fake login form (phishing)",
      summary:
        "Show a form that looks identical to the parent site's login UI and exfiltrate the credentials.",
      body: {
        actionLabels: {
          submit: "Sign in",
          clearLog: "Clear log",
        },
        logMessages: {
          captured: "captured credentials: email={email} password={password}",
          notice:
            "A real attack would send these via fetch / sendBeacon to an attacker server. (This PoC does not transmit anything.)",
        },
        text: {
          callout:
            "In a real attack this iframe would be placed inside the parent page to look like the service's own modal or login area. The user has no easy way to tell the domain is attacker.example. (Combined with the fullscreen overlay scenario, even more dangerous.)",
          formHeading:
            "Fake login form (free to draw anything inside its own origin)",
          emailLabel: "Email",
          passwordLabel: "Password",
          logsHeading: "Captured log",
          emailPlaceholder: "you@example.com",
        },
        explanation: [
          "The form inside the iframe is just a page on its own origin, so it can render any UI and POST values to its own server. SOP is irrelevant here.",
          'Even <code>sandbox="allow-scripts"</code> blocks form submit, but JS can still collect the values and fetch them out. Only <code>sandbox=""</code> truly blocks JS.',
          "The strongest mitigation is a host allowlist on iframe src. If only trusted hosts (YouTube/Vimeo) are allowed, this scenario does not even start.",
        ],
      },
    },
    "auto-download": {
      title: "Auto-download trigger",
      summary: "Force a file download without any user click.",
    },
    "popup-spam": {
      title: "popup / window.open spam",
      summary:
        "Open new windows. Same-origin popups can host arbitrary phishing UI.",
    },
    "autoplay-media": {
      title: "Autoplay media / forced fullscreen",
      summary:
        "Autoplay sound video, call requestFullscreen, and observe what gets through.",
    },
    "notification-permission": {
      title: "Notification permission / push hijack",
      summary:
        "Try Notification.requestPermission. Modern browsers mostly block cross-origin iframe requests, but if permission is granted the origin can send phishing notifications later.",
    },
    "clipboard-hijack": {
      title: "Clipboard hijack",
      summary: "Intercept the copy event and overwrite clipboard contents.",
    },
    "fullscreen-overlay": {
      title: "Fullscreen overlay impersonation",
      summary:
        "Cover the parent page with a fake but pixel-perfect UI rendered inside the iframe.",
      body: {
        actionLabels: {
          showOverlay: "Show fake service overlay",
          tryRealFs: "Real fullscreen API",
          clearLog: "Clear log",
          login: "Sign in",
          closePoc: "(close PoC)",
        },
        logMessages: {
          tryFs: "try document.documentElement.requestFullscreen()",
          fsEntered: "entered fullscreen",
          blocked: "blocked: {message}",
        },
        text: {
          callout:
            "In a real attack the iframe itself is positioned as position:fixed; inset:0; via the parent's CSS. Because the iframe is its own origin, it can draw any UI inside, fooling users into believing they are on the real service.",
          overlayTitle: "Example Workspace — re-authentication required",
          overlayBody:
            "Please sign in again due to a security policy change. (This is a fake screen.)",
          emailLabel: "Email",
          passwordLabel: "Password",
        },
        explanation: [
          "How the iframe is laid out is the parent page's responsibility. If the service stretches arbitrary iframes to 100% width/height, visual impersonation is already possible.",
          "The real fullscreen API requires a user gesture, but a plain DOM overlay with z-index:99999 works immediately with no gesture.",
        ],
      },
    },
    "history-pollution": {
      title: "history.pushState pollution",
      summary:
        "Push a flood of history entries to wreck the parent's back-button behavior.",
    },
    "sop-probe": {
      title: "Same-Origin Policy probe (what is blocked)",
      summary:
        "Try to reach parent.document, parent.localStorage, parent cookies — confirm what SOP actually blocks.",
    },
    "form-auto-submit": {
      title: "Hidden form auto-submit (CSRF-style)",
      summary: "Submit a form to a third-party endpoint without user input.",
    },
    "beacon-exfil": {
      title: "sendBeacon / fetch exfiltration",
      summary:
        "Exfiltrate everything observable inside the iframe to an attacker server.",
    },
    "csrf-image": {
      title: "img tag GET request CSRF",
      summary:
        "The oldest CSRF: img.src to a state-changing GET endpoint sends cookies along.",
    },
    "token-exfil": {
      title: "Parent token / network exfiltration attempts",
      summary:
        "Multi-angle attempts to extract JWT, in-flight network, or storage from the parent. See exactly what SOP blocks and what slips through.",
    },
    "parent-message-listener-probe": {
      title: "Parent message-listener fingerprinting",
      summary:
        "Fire a wide range of postMessage payloads at the parent and observe responses or side effects.",
    },
    "delayed-attack": {
      title: "Delayed / auto-fire payload",
      summary:
        "Countdown via URL params, then auto-fire an action. Used to evade immediate user suspicion.",
    },
    "chained-attack": {
      title: "Chained attack (phishing + fullscreen + redirect)",
      summary:
        "Fullscreen fake UI → credential capture → top redirect to the real site to cover tracks.",
      body: {
        actionLabels: {
          start: "Start chained attack",
          reset: "Reset",
          login: "Sign in",
        },
        logMessages: {
          step1: "[1/3] show fullscreen fake service UI",
          step2:
            "[2/3] captured credentials: email={email} password={password}",
          step2Notice:
            "A real attack would exfiltrate via fetch/sendBeacon to an attacker server",
          step3: "[3/3] top-redirect to the real page to evade suspicion",
          redirectBlocked: "redirect blocked: {message}",
        },
        text: {
          overlayTitle: "Example Workspace",
          overlayBody:
            "Please sign in again due to a security policy change. (Fake PoC screen.)",
          emailLabel: "Email",
          passwordLabel: "Password",
        },
        explanation: [
          "Right after the iframe loads, a fullscreen overlay impersonates the service UI — the user still believes they are on the trusted site.",
          "The user enters credentials → values flow to the iframe's own origin → attacker server receives them.",
          'Immediately after capture, a top redirect to the real site happens; from the user perspective it looks like "I signed in once" and nothing more.',
          "Every step relies only on cross-origin-allowed APIs. None of the steps require SOP to be broken.",
          "Blocking step 1 alone breaks the chain — a host allowlist or a strict sandbox preventing arbitrary iframe embeds is the most effective single defense.",
        ],
      },
    },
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
