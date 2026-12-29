import { escapeHtml } from "@/shared/lib";
import { FAKE_SECRETS, VICTIM_ORIGIN } from "../model/presets";
import type {
  IPagePlan,
  IPageText,
  ISimSettings,
  ISourceSegment,
  TContext,
} from "../model/types";
import { buildHarnessScript, RUNNER_CSP, strictCsp } from "./harness";

/** script 태그만 한 번 지우는 약한 필터 */
const STRIP_SCRIPT = /<\/?script[^>]*>/gi;
const STRIP_SCRIPT_CODE = `input = input.replace(/${STRIP_SCRIPT.source}/gi, "");`;

/** JS 문자열로 넣는다. 꺾쇠를 바꿔 script 태그를 닫지 못하게 한다. */
const toJsString = (value: string) =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

/** 서버가 값을 넣는 틀: [값 앞, 값 뒤] */
const serverTemplate = (
  context: TContext,
  text: IPageText,
  nonce: string,
  encoded: boolean
): [string, string] => {
  if (context === "attr") {
    return [
      `<label>${text.nickname}\n  <input type="text" name="nickname" value="`,
      `">\n</label>`,
    ];
  }
  if (context === "textarea") {
    return [
      `<label>${text.bio}\n  <textarea name="bio" rows="3">`,
      `</textarea>\n</label>`,
    ];
  }
  if (context === "script") {
    const quote = encoded ? "" : '"';
    return [
      `<p>${text.welcome} <b id="who"></b></p>\n<script${nonce}>\n  var nickname = ${quote}`,
      `${quote};\n  document.getElementById("who").textContent = nickname;\n</script>`,
    ];
  }
  if (context === "href") {
    return [`<a href="`, `">${text.homepage}</a>`];
  }
  return [`<h2>${text.comments}</h2>\n<div class="comment">`, `</div>`];
};

const encodeForServer = (value: string, context: TContext) => {
  if (context === "script") return toJsString(value);
  if (context === "href")
    return /^https?:\/\//i.test(value) ? escapeHtml(value) : "#";
  return escapeHtml(value);
};

/** 브라우저의 페이지 코드가 값을 DOM에 넣는 줄 */
const clientSink = (context: TContext, text: IPageText, safe: boolean) => {
  if (context === "attr") {
    return safe
      ? [
          `var field = document.createElement("input");`,
          `field.value = input;`,
          `out.appendChild(field);`,
        ]
      : [`out.innerHTML = '<input type="text" value="' + input + '">';`];
  }
  if (context === "textarea") {
    return safe
      ? [
          `var field = document.createElement("textarea");`,
          `field.value = input;`,
          `out.appendChild(field);`,
        ]
      : [`out.innerHTML = "<textarea>" + input + "</textarea>";`];
  }
  if (context === "script") {
    return safe
      ? [`var nickname = input;`, `out.textContent = nickname;`]
      : [
          `eval('var nickname = "' + input + '"');`,
          `out.textContent = nickname;`,
        ];
  }
  if (context === "href") {
    return [
      `var link = document.createElement("a");`,
      `link.textContent = "${text.homepage}";`,
      safe
        ? `if (/^https?:\\/\\//i.test(input)) link.setAttribute("href", input);`
        : `link.setAttribute("href", input);`,
      `out.appendChild(link);`,
    ];
  }
  return [safe ? `out.textContent = input;` : `out.innerHTML = input;`];
};

const PAGE_STYLE = [
  "body{margin:0;background:#fff;color:#1c2430;font:14px/1.5 system-ui,sans-serif}",
  "header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px;border-bottom:1px solid #d8dee6;background:#f4f6f9}",
  "h1{margin:0;font-size:16px}",
  "header span{color:#566273;font-size:12px}",
  "main{padding:16px}",
  "h2{margin:0 0 8px;font-size:14px}",
  ".comment,#out{min-height:20px;padding:10px 12px;border:1px solid #d8dee6;border-radius:6px;overflow-wrap:anywhere}",
  "label{display:grid;gap:6px;font-weight:600}",
  "input,textarea{box-sizing:border-box;width:100%;padding:8px;border:1px solid #9aa6b5;border-radius:6px;font:inherit;font-weight:400}",
  "a{color:#0b57d0}",
].join("");

interface IBuildOptions {
  locale: string;
  text: IPageText;
  /** 이번 실행의 이름 */
  key: string;
  /** CSP 방어에 쓰는 nonce */
  nonce: string;
}

/**
 * 입력을 고른 경로, 자리, 방어로 처리해 실행할 페이지를 만든다.
 * 화면에 보여 주는 소스는 실행하는 문서의 본문 그대로다.
 */
export const buildPage = (
  payload: string,
  { flow, context, defense }: ISimSettings,
  { locale, text, key, nonce }: IBuildOptions
): IPagePlan => {
  const strict = defense === "csp";
  const nonceAttr = strict ? ` nonce="${nonce}"` : "";
  const server = flow === "stored" || flow === "reflected";
  const source: ISourceSegment[] = [];
  const trusted: string[] = [];

  if (server) {
    const encoded = defense === "escape";
    const value = encoded
      ? encodeForServer(payload, context)
      : defense === "stripScript"
      ? payload.replace(STRIP_SCRIPT, "")
      : payload;
    const [before, after] = serverTemplate(context, text, nonceAttr, encoded);
    source.push({ text: before }, { text: value, mark: true }, { text: after });
    if (context === "script") {
      const code = `${before}${value}${after}`;
      trusted.push(
        code.slice(code.indexOf(">", code.indexOf("<script")) + 1, -9)
      );
    }
  } else {
    const sink = clientSink(context, text, defense === "escape");
    const lines = [
      ...(defense === "stripScript" ? [STRIP_SCRIPT_CODE] : []),
      ...sink,
    ];
    const code =
      flow === "dom"
        ? [
            "",
            `  var out = document.getElementById("out");`,
            `  var input = decodeURIComponent(location.hash.slice(1));`,
            ...lines.map(line => `  ${line}`),
            "",
          ].join("\n")
        : [
            "",
            `  var out = document.getElementById("out");`,
            `  window.addEventListener("message", function (event) {`,
            `    var input = String(event.data);`,
            ...lines.map(line => `    ${line}`),
            `  });`,
            "",
          ].join("\n");
    trusted.push(code);
    source.push({
      text: `<h2>${
        flow === "dom" ? text.results : text.inbox
      }</h2>\n<div id="out"></div>\n<script${nonceAttr}>${code}</script>`,
    });
  }

  const hash = flow === "dom" ? `#${encodeURIComponent(payload)}` : null;
  const url =
    flow === "stored"
      ? `${VICTIM_ORIGIN}/posts/42`
      : flow === "reflected"
      ? `${VICTIM_ORIGIN}/search?q=${encodeURIComponent(payload)}`
      : flow === "dom"
      ? `${VICTIM_ORIGIN}/search${hash}`
      : `${VICTIM_ORIGIN}/inbox`;

  const html = [
    "<!doctype html>",
    `<html lang="${locale}"><head><meta charset="utf-8">`,
    `<meta http-equiv="Content-Security-Policy" content="${
      strict ? strictCsp(nonce) : RUNNER_CSP
    }">`,
    buildHarnessScript(
      {
        key,
        payload,
        hash,
        cookie: FAKE_SECRETS.cookie,
        storage: { ...FAKE_SECRETS.storage },
        trusted,
      },
      strict ? nonce : undefined
    ),
    `<style>${PAGE_STYLE}</style></head><body>`,
    `<header><h1>shop.example</h1><span>${text.signedIn}: demo-user</span></header>`,
    `<main>\n${source.map(segment => segment.text).join("")}\n</main>`,
    "</body></html>",
  ].join("\n");

  return { url, source, html, message: flow === "message" ? payload : null };
};
