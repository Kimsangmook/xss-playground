import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "img onerror",
    value: "<img src=x onerror=\"alert('xss-playground')\">",
  },
  {
    label: "details ontoggle",
    value:
      "<details open ontoggle=\"alert('xss-playground')\"><summary>open</summary></details>",
  },
];

const ko: IScenarioPageI18n = {
  title: "이벤트 핸들러 속성 삽입",
  summary:
    "img onerror, details ontoggle 같은 이벤트 핸들러 속성이 렌더링 과정에서 살아남아 실행되는지 확인합니다.",
  checks: [
    "onerror, onclick, onload 등 on* 속성이 제거되는지 확인",
    "태그 허용 목록은 있어도 속성 허용 목록이 느슨하지 않은지 확인",
    "CSP가 인라인 이벤트 핸들러를 차단하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "이미지를 불러오지 못할 때 생기는 이벤트를 이용하는 대표적인 HTML 속성 XSS입니다.",
    },
    {
      ...payloads[1],
      note: "script 태그를 막아도 이벤트 속성이 남으면 실행될 수 있습니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "<code>&lt;script&gt;</code> 태그를 제거해도 <code>onerror</code>, <code>onclick</code>, <code>onload</code> 같은 이벤트 속성이 남으면 스크립트 실행이 가능합니다.",
  ],
  defense: [
    "태그 허용 목록과 별도로 속성 허용 목록을 관리해야 하며, <code>on*</code> 속성은 기본적으로 제거하는 편이 안전합니다.",
    "CSP에서 인라인 이벤트 핸들러를 막는지도 함께 확인하세요.",
    "직접 만든 정규식 필터 대신 DOMPurify 같은 검증된 sanitizer를 쓰세요. DOMPurify는 기본 설정에서 <code>on*</code> 속성을 모두 지웁니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Event-handler attribute injection",
  summary:
    "Check whether on* attributes such as img onerror or details ontoggle survive rendering and execute.",
  checks: [
    "Verify that on* attributes such as onerror, onclick, and onload are removed",
    "Check that an attribute allowlist is not looser than the tag allowlist",
    "Verify that CSP blocks inline event handlers",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "A classic HTML attribute XSS using an image load failure event.",
    },
    {
      ...payloads[1],
      note: "Even when script tags are blocked, surviving event attributes can execute.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "Stripping <code>&lt;script&gt;</code> is not enough. Event-handler attributes such as <code>onerror</code>, <code>onclick</code>, and <code>onload</code> can still execute scripts.",
  ],
  defense: [
    "Maintain an attribute allowlist alongside the tag allowlist, and prefer dropping all <code>on*</code> attributes by default.",
    "Confirm that your CSP also blocks inline event handlers.",
    "Use a maintained sanitizer such as DOMPurify instead of a hand-written regex filter. DOMPurify removes every <code>on*</code> attribute by default.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "イベントハンドラー属性挿入",
  summary:
    "img onerror や details ontoggle などのイベント属性が残って実行されるか確認します。",
  checks: [
    "onerror, onclick, onload などの on* 属性が除去されるか確認",
    "タグ許可リストはあっても属性許可リストが緩くないか確認",
    "CSP がインラインのイベントハンドラーをブロックするか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "画像の読み込み失敗イベントを利用する、代表的な HTML 属性の XSS です。",
    },
    {
      ...payloads[1],
      note: "script タグを止めてもイベント属性が残ると実行されることがあります。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "<code>&lt;script&gt;</code> タグを取り除いても、<code>onerror</code>、<code>onclick</code>、<code>onload</code> などのイベント属性が残っていればスクリプトを実行できます。",
  ],
  defense: [
    "タグ許可リストとは別に属性許可リストを管理し、<code>on*</code> 属性は基本的に除去する方が安全です。",
    "CSP がインラインのイベントハンドラーもブロックするか確認してください。",
    "自作の正規表現フィルターではなく、DOMPurify のような保守されているサニタイザーを使ってください。DOMPurify は既定で <code>on*</code> 属性をすべて取り除きます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "事件处理器属性注入",
  summary:
    "检查 img onerror、details ontoggle 等事件属性是否在渲染后保留并执行。",
  checks: [
    "确认 onerror、onclick、onload 等 on* 属性是否被移除",
    "确认除标签允许列表外，属性允许列表也足够严格",
    "确认 CSP 是否阻止内联事件处理器",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "利用图片加载失败事件的经典 HTML 属性 XSS。",
    },
    {
      ...payloads[1],
      note: "即使阻止 script 标签，只要事件属性残留仍可能执行。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "仅移除 <code>&lt;script&gt;</code> 标签并不够。<code>onerror</code>、<code>onclick</code>、<code>onload</code> 等事件属性仍可执行脚本。",
  ],
  defense: [
    "除了标签允许列表，还要维护属性允许列表，并默认移除所有 <code>on*</code> 属性会更安全。",
    "同时确认 CSP 是否阻止内联事件处理器。",
    "不要自己写正则过滤器，请使用 DOMPurify 这类持续维护的净化器。DOMPurify 默认会移除所有 <code>on*</code> 属性。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
