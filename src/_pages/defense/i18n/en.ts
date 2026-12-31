import type { IDefenseI18n } from "./types";

export const en: IDefenseI18n = {
  seoTitle: "How to Prevent XSS: Before/After Code and Sanitizer Pitfalls",
  seoDescription:
    "XSS defenses by output context, shown as before and after code. Covers what breaks or still executes after you add a sanitizer such as DOMPurify, and how to recheck each fix with the same test code.",
  title: "How to prevent XSS",
  summary:
    "The right defense depends on where the value is written. This page shows before and after code for each output context and the problems that appear after you add a sanitizer. Once you ship a fix, recheck it with the linked test code.",
  tocLabel: "On this page",
  labels: {
    before: "Before",
    after: "After",
    recheck: "Recheck with this test code",
  },
  principles: {
    title: "Three rules",
    intro: "Pick the one that matches the output context.",
    headers: { method: "Method", does: "What it does", where: "Use it for" },
    rows: [
      {
        method: "Escaping (encoding)",
        does: "Shows the value as literal text. <code>&lt;</code> is rendered as a character, not parsed as a tag.",
        where:
          "Values shown as text: comments, display names, search terms. Most values belong here.",
      },
      {
        method: "Sanitizing",
        does: "Keeps the HTML and removes the parts that can execute.",
        where: "Values that must render as HTML: rich text, Markdown output.",
      },
      {
        method: "Validation",
        does: "Rejects anything that is not in an allowed format.",
        where:
          "Values with a fixed format: URL scheme and host, colors, sizes.",
      },
    ],
    notes: [
      "Do it on output, not when you store the value. The same value can end up in HTML, an attribute, a URL, and a script block, and each context needs different handling. Handling it on output also covers values stored in the past and values that execute later.",
      "Do not run a sanitizer on a value that only needs to be text. Escaping is simpler and safer.",
    ],
  },
  byOutput: {
    title: "Before and after by output context",
    intro:
      "The examples are plain JavaScript with no framework. They are shown as text and never run on this page.",
    items: {
      "html-text": {
        title: "HTML text",
        body: "When you build HTML by concatenating strings, tags inside the value are parsed. Create the element and set <code>textContent</code> instead.",
      },
      attribute: {
        title: "HTML attributes",
        body: "An attribute value can close the quote and add an event handler such as <code>onerror</code>. Use <code>setAttribute</code> instead of building the string. Display names and image descriptions look harmless and end up here.",
      },
      url: {
        title: "URLs",
        body: "Escaping does not protect <code>href</code> or <code>src</code>, because a scheme such as <code>javascript:</code> executes as written. Parse the value with the browser's URL parser and let through only the schemes you allow. Hand-written decoding misses encoded bypasses.",
      },
      "script-block": {
        title: "Script blocks",
        body: "<code>JSON.stringify</code> handles quotes but leaves <code>&lt;/script&gt;</code> alone. If the value closes the block, the rest is parsed as HTML. Replace <code>&lt;</code> with <code>\\u003c</code>. The same applies to JSON-LD.",
      },
      dom: {
        title: "DOM writes",
        body: "Values read from <code>location</code>, <code>postMessage</code>, or storage never pass through the server, so server-side defenses do not apply. Do not pass them to <code>innerHTML</code>, <code>insertAdjacentHTML</code>, or <code>document.write</code>.",
      },
      css: {
        title: "CSS",
        body: "A value placed in a style string can inject other properties or a <code>url()</code>. Validate the format and set a single property.",
      },
    },
  },
  framework: {
    title: "In React and Next.js",
    intro:
      "React escapes values written as <code>{value}</code>. The remaining risk is in the four places where that auto-escaping does not apply.",
    headers: { place: "Where", why: "Why it is risky", fix: "Fix" },
    rows: [
      {
        place: "<code>dangerouslySetInnerHTML</code>",
        why: "The string becomes HTML as is.",
        fix: "Pass only sanitized values.",
      },
      {
        place: "<code>href</code>, <code>src</code>",
        why: "React 18 and earlier do not check the scheme. React 19 blocks <code>javascript:</code> URLs but does not check other schemes or the host.",
        fix: "Run the URL validation above.",
      },
      {
        place: "JSON inside a script",
        why: "JSON-LD and initial data are injected with <code>dangerouslySetInnerHTML</code>.",
        fix: "Replace <code>&lt;</code> with <code>\\u003c</code>.",
      },
      {
        place: "DOM writes through a ref",
        why: "<code>ref.current.innerHTML</code> bypasses React.",
        fix: "Use <code>textContent</code>, or render from state.",
      },
    ],
    notes: [
      "Keep sanitizing in one component. If that component is the only place that uses <code>dangerouslySetInnerHTML</code>, reviews and searches get much easier.",
      "A Next.js Route Handler or API Route that builds HTML as a string gets no auto-escaping from React. Check callback pages and error pages.",
      "Vue's <code>v-html</code> and the unescaped output syntax in server templates (<code>&lt;%- %&gt;</code> in EJS, <code>|safe</code> in Jinja) are the same kind of place as <code>dangerouslySetInnerHTML</code>.",
    ],
  },
  sanitize: {
    title: "Sanitizer pitfalls in production",
    intro:
      "Adding a sanitizer is not the end of the work. These are the cases where legitimate formatting breaks afterwards, or where a path still executes. The examples use DOMPurify.",
    log: {
      title: "Find out what gets removed before you turn it on",
      body: "On a live service, a sanitizer does not remove only dangerous code. It also strips custom attributes your editor relies on and legitimate formatting users added on purpose, so existing posts break. The default allowlist knows nothing about your editor.",
      defaults:
        "By default, DOMPurify 3.5 removes custom attributes that do not start with <code>data-</code>, custom elements, <code>target</code> on links, and <code>iframe</code>. It keeps <code>style</code>, <code>class</code>, and <code>form</code>.",
      steps: [
        "Run the sanitizer over stored content without using the result, and log only the names of the tags and attributes it removed.",
        "Sort the names by frequency and separate legitimate formatting from dangerous markup.",
        "Add only the legitimate formatting to the allowlist, and record why each entry was added.",
        "Keep logging after rollout to catch anything new that starts getting removed.",
      ],
      codeLabel: "Collect the names of removed tags and attributes",
      notes: [
        "If you already have a confirmed vulnerability that executes, do not wait for logs. Turn the sanitizer on first, then use the logs to restore broken formatting through the allowlist.",
        "Log names only. The values contain user content and attack strings.",
        "Never allowlist attributes that start with <code>on</code>, <code>script</code>, or <code>srcdoc</code>, however often they appear.",
      ],
    },
    bypass: {
      title: "When it still executes",
      items: {
        reassemble: {
          title: "Sanitized values are rebuilt into HTML",
          body: "If you read an attribute value back out and concatenate it into a string, you have created new HTML. Sanitizing has to be the last step before the value reaches the page.",
        },
        screens: {
          title: "Only one screen is sanitized",
          body: "The same content is rendered on the read view, the editor, the preview, and the admin console. Find every place that outputs it and check each one.",
        },
        tagName: {
          title: "The editor builds tag or attribute names from input",
          body: "Building a tag name from a value such as a heading level creates a path that skips the sanitizer. Pick tag names from a fixed list only.",
        },
        finalHtml: {
          title: "The stored format is not the final HTML",
          body: "Filtering editor JSON or Markdown before saving does not cover the HTML the renderer produces. Sanitize the final HTML.",
        },
        notHtml: {
          title: "Script blocks and hand-built responses are out of scope",
          body: "An HTML sanitizer does not protect JSON inside a script or a callback page built from strings. Apply the script block handling above separately.",
        },
        iframe: {
          title: "iframe is allowed but its URL is not restricted",
          body: "If you allow iframe for embeds, validate the host of <code>src</code> against an allowlist and add <code>sandbox</code>. Do not allow <code>srcdoc</code>.",
        },
        nonScript: {
          title: "Markup that is not script stays",
          body: "<code>style</code>, <code>class</code>, and <code>form</code> survive the default settings and can be used for overlays or fake input forms. Forbid them if user content does not need them.",
        },
      },
    },
    ops: {
      title: "Problems that show up over time",
      items: [
        {
          title: "Server and browser produce different output",
          body: "With server rendering the sanitizer runs on jsdom, so a different config or version changes the result. Share one config file and test both sides with the same input.",
        },
        {
          title: "The allowlist keeps growing",
          body: "Adding tags and attributes for every feature request ends with nobody knowing why an entry exists. Record a reason for each entry and pin the expected output in tests.",
        },
        {
          title: "Old versions keep old bypasses",
          body: "Bypasses that exploit browser parser differences are fixed in newer sanitizer releases. Treat sanitizer upgrades as security work.",
        },
        {
          title: "target is removed from links",
          body: 'If you need links that open in a new tab, allow <code>target</code> and add <code>rel="noopener noreferrer"</code> in a hook.',
        },
      ],
      linkCodeLabel: "Allow target and add rel",
    },
  },
  isolation: {
    title: "Isolating embeds and user files",
    intro:
      "Encoding cannot help when you embed an external page in an iframe or serve a file a user uploaded. The code may run, so isolate it where it cannot reach your service.",
    items: [
      {
        title: "Host allowlist",
        body: "Decide which hosts can be opened in an iframe. Allowing any URL enables phishing screens, forced navigation, and sending data out.",
      },
      {
        title: "Start sandbox at its strictest",
        body: "Add permissions to <code>sandbox</code> one at a time. Do not grant <code>allow-top-navigation</code>, <code>allow-popups</code>, <code>allow-forms</code>, or <code>allow-downloads</code> to hosts you do not trust. Giving same-origin content both <code>allow-scripts</code> and <code>allow-same-origin</code> defeats the sandbox.",
      },
      {
        title: "Delegate as little as possible",
        body: "Do not hand over fullscreen, autoplay, or clipboard access through the <code>allow</code> attribute. Let the parent page fix the size of the embed and label it as external content.",
      },
      {
        title: "Serve user files from another origin",
        body: "Serve uploads from a separate cookieless domain. Add <code>Content-Security-Policy: sandbox</code> to the response and set the Content-Type to a value the server has verified.",
      },
    ],
    message: {
      title: "Receiving postMessage",
      items: [
        "Compare <code>event.origin</code> for exact equality with an allowed origin. Partial matches such as <code>endsWith</code> can be bypassed.",
        "Handle only messages with a known type and shape. Do not render the content as HTML or navigate to a URL from the message.",
        'When sending, set <code>targetOrigin</code> to the receiver\'s origin instead of <code>"*"</code>. The safest option is not to pass tokens in messages at all.',
      ],
    },
  },
  myths: {
    title: "Common misconceptions",
    headers: { myth: "Misconception", fact: "Reality" },
    rows: [
      {
        myth: "React or Vue makes it safe",
        fact: "Auto-escaping applies to text bindings only. <code>dangerouslySetInnerHTML</code>, <code>v-html</code>, URL attributes, and direct DOM writes are still yours to handle.",
      },
      {
        myth: "Filtering on input is enough",
        fact: "The same value is written to HTML, attributes, URLs, and scripts, and each context has different dangerous characters. It also does not cover screens added later or data stored earlier.",
      },
      {
        myth: "Removing script tags is enough",
        fact: "Event handler attributes, <code>javascript:</code> URLs, and SVG execute too. Manage an allowlist, not a blocklist.",
      },
      {
        myth: "We added a sanitizer, so we are done",
        fact: "As the pitfalls above show, paths that skip the sanitizer remain.",
      },
      {
        myth: "CSP takes care of it",
        fact: "CSP limits the damage of a path you missed. With <code>'unsafe-inline'</code> in the policy it does not block inline scripts.",
      },
    ],
  },
  extra: {
    title: "Defense in depth",
    intro:
      "These settings limit the damage when output handling misses a path. They do not replace it.",
    items: [
      {
        title: "CSP",
        body: "A nonce-based <code>script-src</code> stops injected inline scripts and event handlers from running. Restricting image hosts with <code>img-src</code> also stops an img tag from sending requests to arbitrary URLs.",
      },
      {
        title: "Trusted Types",
        body: "With <code>require-trusted-types-for 'script'</code> in your CSP, passing a plain string to a sink such as <code>innerHTML</code> throws, so missed paths surface during development. Check browser support before relying on it.",
      },
      {
        title: "Cookies",
        body: "Scripts cannot read a session cookie marked <code>HttpOnly</code>. With <code>SameSite=Lax</code> or stricter, the cookie is not sent on POST or image requests from other sites. Do not accept state-changing requests over GET.",
      },
    ],
    codeLabel: "Example response headers",
  },
  verify: {
    title: "Recheck after the fix",
    intro: "Before you call it fixed, recheck with the same test code.",
    steps: [
      "Copy the test code from the scenario linked to each item.",
      "In a development environment you are authorized to test, put it back in the place where it executed before the fix.",
      "If you are not taken to the confirmation page, that path is blocked. Repeat on every other screen that outputs the same value.",
    ],
    checkLink: "Pick the features your service has and check them",
    skillLink: "Check your whole codebase with an AI coding tool",
    learnLink: "Read about attack surfaces and threats in the learning notes",
  },
};
