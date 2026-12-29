import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "HTML entity protocol",
    value:
      "<a href=\"jav&#x61;script:alert('xss-playground')\">encoded protocol</a>",
  },
  {
    label: "newline protocol",
    value:
      "<a href=\"java&#x0A;script:alert('xss-playground')\">newline protocol</a>",
  },
];

const ko: IScenarioPageI18n = {
  title: "인코딩된 javascript: 프로토콜 우회",
  summary:
    "HTML 엔티티, 제어문자, 대소문자 변형으로 javascript: URL 검증을 우회할 수 있는지 확인합니다.",
  checks: [
    "URL 속성 검증 전에 엔티티 디코딩과 제어문자 제거가 수행되는지 확인",
    "프로토콜 allowlist(http, https, mailto 등) 기반으로 검증하는지 확인",
    "렌더러와 sanitizer가 서로 다른 정규화 규칙을 쓰지 않는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "HTML 엔티티로 바꾼 프로토콜",
      note: "속성값을 디코딩한 뒤 프로토콜을 검증하는지 확인합니다.",
    },
    {
      ...payloads[1],
      label: "줄바꿈을 넣은 프로토콜",
      note: "공백과 제어문자를 정규화하지 않고 문자열 앞부분만 검사하는 필터를 찾습니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    'URL 필터가 <code>href.startsWith("javascript:")</code> 같은 문자열 검사만 하면 HTML 엔티티 나 제어문자 변형을 놓칠 수 있습니다.',
  ],
  defense: [
    "검증 순서는 정규화가 먼저입니다. 브라우저가 해석하는 형태와 같은 기준으로 디코딩하고, 허용할 프로토콜만 통과시켜야 합니다.",
    "Markdown, 링크 미리보기, 임베드 카드처럼 링크를 만드는 모든 렌더러가 같은 URL 정책을 쓰는지 확인하세요.",
    "디코딩 규칙을 직접 만들지 말고 브라우저의 URL 파서(<code>new URL()</code>)에 맡긴 뒤 결과의 <code>protocol</code>만 비교하세요. 탭과 줄바꿈 같은 문자는 파서가 브라우저와 같은 방식으로 지웁니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Encoded javascript: protocol bypass",
  summary:
    "Check whether HTML entities, control characters, or casing variations bypass javascript: URL validation.",
  checks: [
    "Decode entities and strip control characters before validating URL attributes",
    "Validate against a protocol allowlist such as http, https, and mailto",
    "Verify that renderers and sanitizers use the same normalization rules",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks whether protocol validation happens after attribute decoding.",
    },
    {
      ...payloads[1],
      note: "Finds filters that only use string prefix checks without normalizing whitespace/control characters.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    'A URL filter based only on <code>href.startsWith("javascript:")</code> can miss entity-encoded or control-character variants.',
  ],
  defense: [
    "Normalization must happen first. Validate the same form the browser will interpret, then allow only approved protocols.",
    "Reuse the same URL policy across Markdown renderers, link previews, embed cards, and profile fields.",
    "Do not write your own decoding rules. Let the browser's URL parser (<code>new URL()</code>) do it, then compare only the resulting <code>protocol</code>. The parser strips characters such as tabs and newlines the same way the browser does.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "エンコードした javascript: によるすり抜け",
  summary:
    "HTML エンティティ、制御文字、大文字小文字の変形で javascript: URL の検証をすり抜けられるか確認します。",
  checks: [
    "URL 属性を検証する前に、エンティティのデコードと制御文字の除去を行うか確認",
    "http、https、mailto などの許可リストでプロトコルを検証するか確認",
    "レンダラーとサニタイザーが同じ正規化の規則を使うか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "HTML エンティティにしたプロトコル",
      note: "属性値をデコードしてからプロトコルを検証しているか確認します。",
    },
    {
      ...payloads[1],
      label: "改行を入れたプロトコル",
      note: "空白や制御文字を正規化せず、文字列の先頭だけを調べるフィルターを見つけます。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    '<code>href.startsWith("javascript:")</code> のような文字列の比較だけでは、HTML エンティティや制御文字による変形を見逃すことがあります。',
  ],
  defense: [
    "検証の前に正規化が必要です。ブラウザーの解釈と同じ基準でデコードし、許可したプロトコルだけを通してください。",
    "Markdown、リンクのプレビュー、埋め込みカードなど、リンクを作るすべてのレンダラーが同じ URL ポリシーを使っているか確認してください。",
    "デコードの規則を自作せず、ブラウザーの URL パーサー（<code>new URL()</code>）に任せて、結果の <code>protocol</code> だけを比較してください。タブや改行などの文字は、パーサーがブラウザーと同じ方法で取り除きます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "用编码绕过 javascript: 检查",
  summary:
    "检查能否用 HTML 实体、控制字符或大小写变化绕过对 javascript: URL 的校验。",
  checks: [
    "确认校验 URL 属性前先解码实体并移除控制字符",
    "确认用 http、https、mailto 等允许列表校验协议",
    "确认渲染器与净化器使用相同的规范化规则",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "用 HTML 实体书写的协议",
      note: "检查是否先解码属性值，再校验协议。",
    },
    {
      ...payloads[1],
      label: "插入换行的协议",
      note: "用于找出只检查字符串开头、未规范化空白和控制字符的过滤器。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    '只做 <code>href.startsWith("javascript:")</code> 这样的字符串检查，可能漏掉 HTML 实体或控制字符的变体。',
  ],
  defense: [
    "必须先规范化。按与浏览器相同的规则解码，然后只放行允许的协议。",
    "请确认 Markdown、链接预览、嵌入卡片等所有生成链接的渲染器都使用同一套 URL 策略。",
    "不要自己编写解码规则，交给浏览器的 URL 解析器（<code>new URL()</code>），再只比较结果中的 <code>protocol</code>。制表符、换行等字符会由解析器按与浏览器相同的方式去除。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
