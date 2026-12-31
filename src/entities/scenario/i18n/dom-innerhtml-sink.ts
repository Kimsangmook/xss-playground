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
  title: "innerHTML sink를 통한 DOM XSS",
  summary:
    "location, hash, postMessage 등에서 온 문자열이 innerHTML 같은 위험한 sink로 들어갈 때 DOM 기반 XSS가 발생하는지 확인합니다.",
  checks: [
    "신뢰할 수 없는 값이 innerHTML, outerHTML, insertAdjacentHTML로 들어가는지 확인",
    "textContent나 DOM API 기반 렌더링으로 대체할 수 있는지 확인",
    "라우터, hash, postMessage 값을 화면에 렌더링하기 전에 검증하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "img onerror",
      note: "innerHTML로 삽입했을 때 이벤트 핸들러가 실행되는지 확인합니다.",
    },
    {
      ...payloads[1],
      note: "autofocus로 발생하는 포커스 이벤트를 통해 실행되는 DOM XSS를 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "서버 응답이 안전해도, 클라이언트 코드가 신뢰할 수 없는 값(source)을 위험한 출력 지점(sink)에 넘기면 DOM 기반 XSS가 발생합니다.",
    "대표적인 source는 <code>location.search</code>, <code>location.hash</code>, <code>postMessage</code>, 스토리지 값이고, 대표적인 sink는 <code>innerHTML</code>, <code>outerHTML</code>, <code>insertAdjacentHTML</code>입니다.",
  ],
  defense: [
    "가능하면 <code>textContent</code>나 DOM API로 렌더링하고, HTML이 꼭 필요할 때만 신뢰할 수 있는 HTML 필터를 거치세요.",
    "Trusted Types(CSP <code>require-trusted-types-for 'script'</code>)를 켜면 문자열을 <code>innerHTML</code> 같은 sink에 그대로 넘기는 코드에서 예외가 발생하므로 놓친 경로를 찾기 쉽습니다. 적용 전에 브라우저 지원 범위를 확인하세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "DOM XSS via innerHTML",
  summary:
    "Check whether untrusted values from location, the hash, postMessage, and similar sources reach dangerous sinks such as innerHTML.",
  checks: [
    "Check whether untrusted values reach innerHTML, outerHTML, or insertAdjacentHTML",
    "Check whether rendering can be replaced with textContent or DOM APIs",
    "Validate router, hash, and postMessage values before writing them to a sink",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks whether event handlers fire when the markup is inserted through innerHTML.",
    },
    {
      ...payloads[1],
      note: "Checks a DOM XSS path that fires on the autofocus focus event.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "DOM-based XSS can happen even when the server response is safe: the client code itself passes an untrusted source into a dangerous sink.",
    "Typical sources are <code>location.search</code>, <code>location.hash</code>, <code>postMessage</code>, and storage values. Typical sinks are <code>innerHTML</code>, <code>outerHTML</code>, and <code>insertAdjacentHTML</code>.",
  ],
  defense: [
    "Render with <code>textContent</code> or DOM APIs wherever you can, and when you really need HTML, run it through a trusted sanitizer first.",
    "With Trusted Types (CSP <code>require-trusted-types-for 'script'</code>), code that passes a plain string to a sink such as <code>innerHTML</code> throws, which makes missed paths easy to find. Check browser support before relying on it.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "innerHTML 経由の DOM XSS",
  summary:
    "location、hash、postMessage などに由来する文字列が innerHTML のような危険なシンクに渡ったとき、DOM ベースの XSS が発生するか確認します。",
  checks: [
    "信頼できない値が innerHTML、outerHTML、insertAdjacentHTML に渡っていないか確認",
    "textContent や DOM API に置き換えられるか確認",
    "ルーター、hash、postMessage の値を画面に描画する前に検証しているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "img onerror",
      note: "innerHTML で挿入したときにイベントハンドラーが実行されるか確認します。",
    },
    {
      ...payloads[1],
      note: "autofocus によるフォーカスイベントで実行される DOM XSS を確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "サーバーの応答が安全でも、クライアント側のコードが信頼できない値（ソース）を危険な出力先（シンク）に渡すと、DOM ベースの XSS が発生します。",
    "代表的なソースは <code>location.search</code>、<code>location.hash</code>、<code>postMessage</code>、ストレージの値です。代表的なシンクは <code>innerHTML</code>、<code>outerHTML</code>、<code>insertAdjacentHTML</code> です。",
  ],
  defense: [
    "可能なら <code>textContent</code> や DOM API で描画し、HTML が必要な場合だけ信頼できる HTML フィルターを通してください。",
    "Trusted Types（CSP の <code>require-trusted-types-for 'script'</code>）を有効にすると、文字列を <code>innerHTML</code> などのシンクに直接渡すコードが例外を投げるため、見落とした経路を見つけやすくなります。導入前にブラウザの対応状況を確認してください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "通过 innerHTML 触发的 DOM XSS",
  summary:
    "检查来自 location、hash、postMessage 等的字符串流入 innerHTML 这类危险 sink 时，是否会触发 DOM 型 XSS。",
  checks: [
    "确认不可信的值是否会流入 innerHTML、outerHTML 或 insertAdjacentHTML",
    "确认是否可改用 textContent / DOM API 渲染",
    "确认路由、hash、postMessage 的值在写入页面前经过校验",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "img onerror",
      note: "检查通过 innerHTML 插入时事件处理函数是否执行。",
    },
    { ...payloads[1], note: "检查由 autofocus 的聚焦事件触发的 DOM XSS。" },
  ],
  explanationHeading: "说明",
  explanation: [
    "即使服务端响应是安全的，只要客户端代码把不可信的值（source）传给危险的输出位置（sink），就会产生 DOM 型 XSS。",
    "典型的 source 有 <code>location.search</code>、<code>location.hash</code>、<code>postMessage</code> 以及本地存储中的值；典型的 sink 有 <code>innerHTML</code>、<code>outerHTML</code>、<code>insertAdjacentHTML</code>。",
  ],
  defense: [
    "尽量用 <code>textContent</code> 或 DOM API 渲染；确实需要 HTML 时，先过一遍可信的 HTML 过滤器。",
    "启用 Trusted Types（CSP <code>require-trusted-types-for 'script'</code>）后，把字符串直接传给 <code>innerHTML</code> 等 sink 的代码会抛出异常，便于找出遗漏的路径。上线前先确认浏览器兼容性。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
