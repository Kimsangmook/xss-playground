import type { TDefenseTopic } from "@/entities/scenario";

/** 출력 위치별 구역. 순서가 화면의 순서다. */
export const OUTPUTS = [
  "html-text",
  "attribute",
  "url",
  "script-block",
  "dom",
  "css",
] as const satisfies readonly TDefenseTopic[];

export type TOutput = (typeof OUTPUTS)[number];

interface ISample {
  before: string;
  after: string;
}

/**
 * 글자로만 보여 주는 예시다. 이 화면에서 실행하지 않는다.
 * 네 언어가 같은 코드를 쓰므로 주석을 넣지 않고, 설명은 문구에 둔다.
 */
export const OUTPUT_SAMPLES: Record<TOutput, ISample> = {
  "html-text": {
    before: `el.innerHTML = "<p>" + comment + "</p>";`,
    after: `const p = document.createElement("p");
p.textContent = comment;
el.append(p);`,
  },
  attribute: {
    before: `el.innerHTML = '<img alt="' + nickname + '" src="/icon.png">';`,
    after: `const img = document.createElement("img");
img.setAttribute("alt", nickname);
img.src = "/icon.png";
el.append(img);`,
  },
  url: {
    before: `link.href = userUrl;`,
    after: `const ALLOWED = ["http:", "https:", "mailto:"];

const toSafeUrl = value => {
  try {
    const url = new URL(value, location.origin);
    return ALLOWED.includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
};

const safe = toSafeUrl(userUrl);
if (safe) link.href = safe;`,
  },
  "script-block": {
    before: `const html =
  "<script>window.__DATA__ = " + JSON.stringify(data) + "</script>";`,
    after: `const json = JSON.stringify(data).replace(/</g, "\\\\u003c");
const html = "<script>window.__DATA__ = " + json + "</script>";`,
  },
  dom: {
    before: `const q = new URLSearchParams(location.search).get("q");
result.innerHTML = q;`,
    after: `const q = new URLSearchParams(location.search).get("q");
result.textContent = q;`,
  },
  css: {
    before: `box.setAttribute("style", "color:" + userColor);`,
    after: `if (/^#[0-9a-f]{6}$/i.test(userColor)) {
  box.style.setProperty("color", userColor);
}`,
  },
};

export const REACT_SAMPLE: ISample = {
  before: `<div dangerouslySetInnerHTML={{ __html: post.body }} />`,
  after: `import DOMPurify from "isomorphic-dompurify";

<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.body) }} />`,
};

/** DOMPurify 3.5에서 확인했다. `removed`는 직전 sanitize에서 지운 태그와 속성이다. */
export const LOG_SAMPLE = `const clean = DOMPurify.sanitize(html);

const removed = Array.from(DOMPurify.removed, item =>
  item.attribute
    ? "attr:" + item.from.nodeName.toLowerCase() + "[" + item.attribute.name + "]"
    : "tag:" + item.element.nodeName.toLowerCase()
);

if (removed.length > 0) logger.info("sanitize_removed", { removed });`;

export const LINK_SAMPLE = `DOMPurify.addHook("afterSanitizeAttributes", node => {
  if (node.tagName === "A" && node.getAttribute("target") === "_blank") {
    node.setAttribute("rel", "noopener noreferrer");
  }
});

const clean = DOMPurify.sanitize(html, { ADD_ATTR: ["target"] });`;

export const HEADER_SAMPLE = `Content-Security-Policy: script-src 'nonce-<random>' 'strict-dynamic'; object-src 'none'; base-uri 'none'
Set-Cookie: session=<value>; HttpOnly; Secure; SameSite=Lax`;

/** sanitizer를 붙이고도 실행되는 경우. 순서가 화면의 순서다. */
export const BYPASSES = [
  { id: "reassemble", scenarios: ["dom-innerhtml-sink"] },
  { id: "screens", scenarios: ["blind-xss-workflow"] },
  { id: "tagName", scenarios: [] },
  { id: "finalHtml", scenarios: ["markdown-link-xss"] },
  { id: "notHtml", scenarios: ["js-context-breakout"] },
  { id: "iframe", scenarios: ["data-url-wrapper"] },
  { id: "nonScript", scenarios: ["fullscreen-overlay", "phishing-form"] },
] as const satisfies readonly { id: string; scenarios: readonly string[] }[];

export type TBypass = (typeof BYPASSES)[number]["id"];
