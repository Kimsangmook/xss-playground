import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "inline script alert",
    value: '<script>alert("xss-playground")</script>',
  },
  {
    label: "script side effect",
    value:
      '<script>document.body.dataset.xssPlayground="script-fired"</script>',
  },
];

const ko: IScenarioPageI18n = {
  title: "script 태그 삽입",
  summary:
    "사용자 입력이 HTML 문서로 그대로 파싱될 때 <script> 태그가 실행 가능한지 확인합니다.",
  checks: [
    "입력값이 텍스트로 이스케이프되는지, 실제 script 태그로 파싱되는지 확인",
    "HTML 필터가 script 태그와 위험 속성을 제거하는지 확인",
    "CSP script-src가 인라인 script 실행을 막는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "알림창 띄우기",
      note: "서버가 입력을 HTML 문서에 그대로 넣는지 확인하는 가장 기본적인 페이로드입니다.",
    },
    {
      ...payloads[1],
      label: "화면에 표시만 남기기",
      note: "알림창 없이 DOM이 바뀌었는지로 실행 여부를 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "서버가 사용자 입력을 HTML 문서에 그대로 반영하면 파서가 <code>&lt;script&gt;</code> 태그를 그대로 해석해 실행할 수 있습니다.",
    "반대로 <code>innerHTML</code>로 나중에 삽입한 script 태그는 최신 브라우저에서 보통 실행되지 않습니다. 이 페이지에서는 예시를 텍스트로 표시하고 HTML 텍스트 컨텍스트에 맞춘 이스케이프 결과와 비교합니다.",
  ],
  defense: [
    "출력 컨텍스트별 인코딩, 신뢰할 수 있는 HTML 필터, CSP <code>script-src</code>를 조합해 방어하세요.",
    "HTML 텍스트 컨텍스트에서는 <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code>와 따옴표를 엔티티로 바꿔 출력하세요. 템플릿 엔진이나 React의 기본 자동 이스케이프를 끄지 않는 것이 가장 쉬운 방법입니다.",
    "CSP는 nonce나 hash 기반 <code>script-src</code>로 두고 <code>'unsafe-inline'</code>을 빼야 주입된 인라인 script가 막힙니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "script tag injection",
  summary:
    "Check whether a raw script tag executes when user input is parsed as an HTML document.",
  checks: [
    "Check whether input is escaped as text or parsed as a real script tag",
    "Check whether your HTML filter removes script tags and dangerous attributes",
    "Check whether CSP script-src blocks inline script execution",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "The baseline payload for checking raw reflection into an HTML document.",
    },
    {
      ...payloads[1],
      note: "Use a DOM side effect when you do not want an alert dialog.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "If the server reflects user input directly into the HTML document, <code>&lt;script&gt;</code> tags get parsed and executed.",
    "Script tags inserted later via <code>innerHTML</code> don't execute in modern browsers. This page displays sample input as text and compares it with the escaped output for an HTML text context.",
  ],
  defense: [
    "Combine context-aware output encoding, a trusted HTML sanitizer, and CSP <code>script-src</code>.",
    "In an HTML text context, output <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code>, and quotes as entities. The easiest way is to leave the default auto-escaping of your template engine or React turned on.",
    "Use a nonce- or hash-based CSP <code>script-src</code> without <code>'unsafe-inline'</code>, so an injected inline script does not run.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "script タグ挿入",
  summary:
    "ユーザー入力が HTML 文書としてそのまま解析されるとき、script タグが実行されるか確認します。",
  checks: [
    "入力値がテキストとしてエスケープされるか、本物の script タグとして解析されるか確認",
    "HTML フィルターが script タグと危険な属性を取り除くか確認",
    "CSP の script-src がインラインスクリプトの実行をブロックするか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "アラートを表示",
      note: "サーバーが入力を HTML 文書にそのまま入れるかを確認する、最も基本的なペイロードです。",
    },
    {
      ...payloads[1],
      label: "目印だけを残す",
      note: "アラートを出さず、DOM の変化で実行されたかを確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "サーバーがユーザー入力を HTML 文書にそのまま出力すると、パーサーが <code>&lt;script&gt;</code> タグを解釈して実行することがあります。",
    "一方で <code>innerHTML</code> に後から挿入された script タグは現在のブラウザでは通常実行されません。このページでは入力例をテキストで表示し、HTML のテキストコンテキスト向けにエスケープした出力と比較します。",
  ],
  defense: [
    "対策はコンテキスト別の出力エンコーディング、信頼できる HTML フィルター、CSP <code>script-src</code> の組み合わせで確認します。",
    "HTML のテキストコンテキストでは <code>&lt;</code>、<code>&gt;</code>、<code>&amp;</code> と引用符をエンティティに変えて出力します。テンプレートエンジンや React の自動エスケープを無効にしないのが最も簡単です。",
    "CSP は nonce または hash を使う <code>script-src</code> にし、<code>'unsafe-inline'</code> を外すと、注入されたインラインスクリプトは実行されません。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "script 标签注入",
  summary: "检查用户输入被直接作为 HTML 文档解析时，script 标签是否会执行。",
  checks: [
    "确认输入是被转义为文本，还是被解析成真实 script 标签",
    "确认 HTML 过滤器是否移除 script 标签和危险属性",
    "确认 CSP script-src 是否阻止内联 script 执行",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "弹出提示框",
      note: "最基础的 payload，用于检查服务器是否把输入原样放入 HTML 文档。",
    },
    {
      ...payloads[1],
      label: "仅留下标记",
      note: "不弹出提示框，通过 DOM 的变化判断是否已运行。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "如果服务器把用户输入直接反射进 HTML 文档，<code>&lt;script&gt;</code> 标签会被解析并执行。",
    "相反，事后通过 <code>innerHTML</code> 插入的 script 标签在现代浏览器中通常不会执行。本页面以文本显示示例输入，并与针对 HTML 文本上下文转义后的输出进行比较。",
  ],
  defense: [
    "防御要结合上下文相关的输出编码、可信的 HTML 过滤器和 CSP <code>script-src</code>。",
    "在 HTML 文本上下文中，把 <code>&lt;</code>、<code>&gt;</code>、<code>&amp;</code> 和引号输出为实体。最简单的做法是不要关闭模板引擎或 React 默认的自动转义。",
    "CSP 使用基于 nonce 或 hash 的 <code>script-src</code>，并去掉 <code>'unsafe-inline'</code>，注入的内联 script 就不会执行。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
