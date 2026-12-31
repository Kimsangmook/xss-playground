import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "anchor href javascript",
    value: "<a href=\"javascript:alert('xss-playground')\">click me</a>",
  },
  {
    label: "form action javascript",
    value:
      "<form action=\"javascript:alert('xss-playground')\"><button>submit</button></form>",
  },
];

const ko: IScenarioPageI18n = {
  title: "javascript: URL 프로토콜",
  summary:
    "링크 href나 폼 action에 javascript: 프로토콜이 남아, 클릭하거나 제출할 때 실행되는지 확인합니다.",
  checks: [
    "href/action/src 같은 URL 속성에서 javascript: 가 제거되는지 확인",
    "대소문자, 공백, HTML 엔티티를 정규화한 뒤 검증하는지 확인",
    "사용자 클릭이 필요한 지연 실행 페이로드도 차단되는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "링크 href",
      note: "링크를 클릭하면 실행되는 URL 프로토콜 XSS입니다.",
    },
    {
      ...payloads[1],
      label: "폼 action",
      note: "href뿐 아니라 action 같은 URL 속성도 검증하는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "<code>javascript:</code> URL은 클릭이나 제출 같은 사용자 동작이 있어야 실행되므로 렌더링 결과만 확인해서는 놓치기 쉽습니다.",
  ],
  defense: [
    "<code>href</code>, <code>src</code>, <code>action</code>, <code>formaction</code> 등 URL을 받는 모든 속성에서 프로토콜 검증이 필요합니다.",
    "검증 전에는 엔티티 디코딩, 앞뒤 공백 제거, 대소문자 정규화를 먼저 적용하세요.",
    "블랙리스트보다 허용 목록이 안전합니다. <code>new URL()</code>로 파싱한 뒤 <code>protocol</code>이 <code>http:</code>, <code>https:</code>, <code>mailto:</code>처럼 허용한 값일 때만 출력하세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "javascript: URL protocol",
  summary:
    "Check whether javascript: remains in URL attributes such as href or action and executes on user interaction.",
  checks: [
    "Verify that javascript: is removed from URL-bearing attributes such as href, action, and src",
    "Normalize case, whitespace, and entity encoding before validation",
    "Confirm that delayed payloads requiring a user click are also blocked",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "URL-scheme XSS that fires when the user clicks the link.",
    },
    {
      ...payloads[1],
      note: "Check that URL attributes other than href, such as action, are validated too.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "<code>javascript:</code> URLs only fire on a user action such as a click or submit, so checking the rendered output alone can miss them.",
  ],
  defense: [
    "Validate the protocol on every URL-bearing attribute: <code>href</code>, <code>src</code>, <code>action</code>, <code>formaction</code>, and similar attributes.",
    "Before validating, decode entities, trim whitespace, and normalize case.",
    "An allowlist is safer than a blocklist. Parse the value with <code>new URL()</code> and output it only when <code>protocol</code> is one you allow, such as <code>http:</code>, <code>https:</code>, or <code>mailto:</code>.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "javascript: URL プロトコル",
  summary:
    "リンクの href やフォームの action に javascript: が残り、クリックや送信で実行されるか確認します。",
  checks: [
    "href/action/src などの URL 属性から javascript: が除去されるか確認",
    "大文字小文字、空白、HTML エンティティを正規化してから検証するか確認",
    "クリックして初めて実行されるペイロードもブロックされるか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "リンクの href",
      note: "リンクをクリックすると実行される、URL プロトコルの XSS です。",
    },
    {
      ...payloads[1],
      label: "フォームの action",
      note: "href だけでなく、action などの URL 属性も検証しているか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "<code>javascript:</code> URL はクリックや送信の後に実行されるため、表示を確認するだけでは見落としがちです。",
  ],
  defense: [
    "<code>href</code>, <code>src</code>, <code>action</code>, <code>formaction</code> など URL を受け取るすべての属性でプロトコル検証が必要です。",
    "検証の前に、エンティティのデコード、前後の空白の除去、大文字小文字の正規化を行ってください。",
    "ブラックリストより許可リストのほうが安全です。<code>new URL()</code> でパースし、<code>protocol</code> が <code>http:</code>、<code>https:</code>、<code>mailto:</code> など許可した値のときだけ出力してください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "javascript: URL 协议",
  summary:
    "检查链接 href 或表单 action 中是否残留 javascript:，并在点击或提交时运行。",
  checks: [
    "确认 href/action/src 等 URL 属性中的 javascript: 是否被移除",
    "确认先规范化大小写、空白和 HTML 实体，再进行校验",
    "确认需要点击才触发的 payload 也会被拦截",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "链接 href",
      note: "点击链接后运行的 URL 协议型 XSS。",
    },
    {
      ...payloads[1],
      label: "表单 action",
      note: "除 href 外，也检查 action 等 URL 属性。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "<code>javascript:</code> URL 会在点击或提交后运行，只看渲染结果很容易漏掉。",
  ],
  defense: [
    "需要在 <code>href</code>、<code>src</code>、<code>action</code>、<code>formaction</code> 等所有 URL 属性上校验协议。",
    "校验前先解码实体、去除首尾空白并统一大小写。",
    "白名单比黑名单更安全。先用 <code>new URL()</code> 解析，只有 <code>protocol</code> 是 <code>http:</code>、<code>https:</code>、<code>mailto:</code> 等允许的值时才输出。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
