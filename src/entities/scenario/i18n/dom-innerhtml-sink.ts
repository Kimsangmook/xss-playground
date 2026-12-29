import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "img onerror DOM sink",
    value: "<img src=x onerror=\"alert('dom-xss')\">",
  },
  {
    label: "autofocus onfocus",
    value:
      '<input autofocus onfocus="alert(\'dom-xss\')" value="focus payload">',
  },
];

const ko: IScenarioPageI18n = {
  title: "innerHTML로 넣는 DOM XSS",
  summary:
    "location, hash, postMessage 등에서 온 문자열을 innerHTML처럼 위험한 sink에 넣을 때 DOM 기반 XSS가 생기는지 확인합니다.",
  checks: [
    "신뢰할 수 없는 값이 innerHTML, outerHTML, insertAdjacentHTML로 들어가는지 확인",
    "textContent / DOM API 기반 렌더링으로 대체 가능한지 확인",
    "라우터, hash, postMessage 값을 화면에 넣기 전에 검증하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "img onerror",
      note: "innerHTML로 넣었을 때 이벤트 핸들러가 실행되는지 확인합니다.",
    },
    {
      ...payloads[1],
      note: "자동 포커스 이벤트로 실행되는 DOM XSS를 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "서버 응답이 안전해도, 클라이언트 코드가 신뢰할 수 없는 값(source)을 위험한 출력 지점(sink)에 넣으면 DOM 기반 XSS가 생깁니다.",
    "대표 source는 <code>location.search</code>, <code>location.hash</code>, <code>postMessage</code>, 저장소의 값이고, 대표 sink는 <code>innerHTML</code>, <code>outerHTML</code>, <code>insertAdjacentHTML</code>입니다.",
  ],
  defense: [
    "가능한 경우 <code>textContent</code> 나 DOM API로 렌더링하고, HTML이 필요할 때만 HTML 필터를 통과시키세요.",
    "Trusted Types(CSP <code>require-trusted-types-for 'script'</code>)를 켜면 문자열을 <code>innerHTML</code> 같은 sink에 바로 넣는 코드가 예외를 던져, 놓친 경로를 찾기 쉽습니다. 브라우저 지원 범위를 확인하고 쓰세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "DOM innerHTML sink",
  summary:
    "Check whether untrusted values from location, hash, postMessage, and similar sources reach unsafe sinks such as innerHTML.",
  checks: [
    "Verify whether untrusted sources reach innerHTML, outerHTML, or insertAdjacentHTML",
    "Check whether rendering can be replaced with textContent or DOM APIs",
    "Validate client router, hash, and postMessage payloads before writing to a sink",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks whether event handlers execute when inserted through innerHTML.",
    },
    {
      ...payloads[1],
      note: "Checks a DOM XSS path triggered by automatic focus.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "DOM-based XSS can happen even when the server response is safe. The client code itself passes an untrusted source into an unsafe sink.",
    "Typical sources are <code>location.search</code>, <code>location.hash</code>, <code>postMessage</code>, and storage values. Typical sinks are <code>innerHTML</code>, <code>outerHTML</code>, and <code>insertAdjacentHTML</code>.",
  ],
  defense: [
    "Render via <code>textContent</code> or DOM APIs whenever possible, and route real HTML only through a trusted HTML filter.",
    "With Trusted Types (CSP <code>require-trusted-types-for 'script'</code>), code that passes a plain string to a sink such as <code>innerHTML</code> throws, which makes missed paths easy to find. Check browser support before relying on it.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "innerHTML に入れる DOM XSS",
  summary:
    "location、hash、postMessage などから来た文字列が、innerHTML のような危険な sink に入ると DOM ベースの XSS が起きるか確認します。",
  checks: [
    "信頼できない値が innerHTML、outerHTML、insertAdjacentHTML に入っていないか確認",
    "textContent や DOM API に置き換えられるか確認",
    "ルーター、hash、postMessage の値を画面に入れる前に検証しているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "img onerror",
      note: "innerHTML 挿入時にイベントハンドラーが実行されるか確認します。",
    },
    {
      ...payloads[1],
      note: "自動フォーカスのイベントで実行される DOM XSS を確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "サーバーの応答が安全でも、クライアントのコードが信頼できない値（source）を危険な出力先（sink）に渡すと、DOM ベースの XSS が発生します。",
    "代表的な source は <code>location.search</code>、<code>location.hash</code>、<code>postMessage</code>、ストレージの値です。代表的な sink は <code>innerHTML</code>、<code>outerHTML</code>、<code>insertAdjacentHTML</code> です。",
  ],
  defense: [
    "可能なら <code>textContent</code> や DOM API で描画し、HTML が必要な場合だけ信頼できる HTML フィルターを通してください。",
    "Trusted Types（CSP の <code>require-trusted-types-for 'script'</code>）を有効にすると、文字列を <code>innerHTML</code> などの sink に直接渡すコードが例外を投げるため、見落とした経路を見つけやすくなります。ブラウザーの対応状況を確認して使ってください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "写入 innerHTML 的 DOM XSS",
  summary:
    "检查来自 location、hash、postMessage 等的字符串写入 innerHTML 这类危险 sink 时，是否会产生 DOM 型 XSS。",
  checks: [
    "确认不可信的值是否进入 innerHTML、outerHTML 或 insertAdjacentHTML",
    "确认是否可改用 textContent / DOM API 渲染",
    "确认路由、hash、postMessage 的值在写入页面前经过校验",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "img onerror",
      note: "检查通过 innerHTML 插入时事件处理器是否执行。",
    },
    { ...payloads[1], note: "检查由自动聚焦事件触发的 DOM XSS。" },
  ],
  explanationHeading: "说明",
  explanation: [
    "即使服务器响应安全，客户端代码把不可信的值（source）传给危险的输出位置（sink）时，也会产生 DOM 型 XSS。",
    "典型的 source 有 <code>location.search</code>、<code>location.hash</code>、<code>postMessage</code> 和存储中的值；典型的 sink 有 <code>innerHTML</code>、<code>outerHTML</code>、<code>insertAdjacentHTML</code>。",
  ],
  defense: [
    "尽可能使用 <code>textContent</code> 或 DOM API 渲染；只有确实需要 HTML 时，才通过可信 HTML 过滤器。",
    "启用 Trusted Types（CSP <code>require-trusted-types-for 'script'</code>）后，把字符串直接传给 <code>innerHTML</code> 等 sink 的代码会抛出异常，便于找出遗漏的路径。使用前请确认浏览器支持情况。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
