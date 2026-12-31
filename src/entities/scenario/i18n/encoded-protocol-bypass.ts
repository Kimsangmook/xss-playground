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
    "HTML 엔티티, 제어 문자, 대소문자 변형으로 javascript: URL 검증을 우회할 수 있는지 확인합니다.",
  checks: [
    "URL 속성을 검증하기 전에 엔티티를 디코딩하고 제어 문자를 제거하는지 확인",
    "http, https, mailto 등 프로토콜 허용 목록으로 검증하는지 확인",
    "렌더러와 sanitizer가 같은 정규화 규칙을 쓰는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "HTML 엔티티로 인코딩한 프로토콜",
      note: "속성값을 디코딩한 뒤 프로토콜을 검증하는지 확인합니다.",
    },
    {
      ...payloads[1],
      label: "줄바꿈을 삽입한 프로토콜",
      note: "공백과 제어 문자를 정규화하지 않고 문자열 접두사만 검사하는 필터를 찾아냅니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    'URL 필터가 <code>href.startsWith("javascript:")</code> 같은 문자열 비교만 하면 HTML 엔티티나 제어 문자를 이용한 변형을 놓칠 수 있습니다.',
  ],
  defense: [
    "정규화가 검증보다 먼저입니다. 브라우저가 해석하는 것과 같은 기준으로 디코딩한 뒤, 허용한 프로토콜만 통과시켜야 합니다.",
    "Markdown, 링크 미리보기, 임베드 카드처럼 링크를 만드는 모든 렌더러가 같은 URL 정책을 쓰는지 확인하세요.",
    "디코딩 규칙을 직접 구현하지 말고 브라우저의 URL 파서(<code>new URL()</code>)에 맡긴 뒤 결과의 <code>protocol</code>만 비교하세요. 탭이나 줄바꿈 같은 문자는 파서가 브라우저와 같은 방식으로 제거합니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Encoded javascript: protocol bypass",
  summary:
    "Check whether HTML entities, control characters, or mixed case can bypass javascript: URL validation.",
  checks: [
    "Decode entities and strip control characters before validating URL attributes",
    "Validate against a protocol allowlist such as http, https, and mailto",
    "Verify that renderers and sanitizers use the same normalization rules",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks whether the protocol is validated after the attribute value is decoded.",
    },
    {
      ...payloads[1],
      note: "Catches filters that only check the string prefix without normalizing whitespace and control characters.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    'A URL filter that relies only on <code>href.startsWith("javascript:")</code> can miss entity-encoded or control-character variants.',
  ],
  defense: [
    "Normalize first, then validate. Decode the value the same way the browser will interpret it, then let only allowed protocols through.",
    "Make sure every renderer that produces links, such as Markdown, link previews, and embed cards, uses the same URL policy.",
    "Don't write your own decoding rules. Let the browser's URL parser (<code>new URL()</code>) do it, then compare only the resulting <code>protocol</code>. The parser strips characters such as tabs and newlines the same way the browser does.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "エンコードした javascript: プロトコルによるバイパス",
  summary:
    "HTML エンティティ、制御文字、大文字小文字の違いを使って javascript: URL の検証をバイパスできるか確認します。",
  checks: [
    "URL 属性を検証する前に、エンティティのデコードと制御文字の除去を行うか確認",
    "http、https、mailto などの許可リストでプロトコルを検証するか確認",
    "レンダラーとサニタイザーが同じ正規化ルールを使っているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "HTML エンティティでエンコードしたプロトコル",
      note: "属性値をデコードしてからプロトコルを検証しているか確認します。",
    },
    {
      ...payloads[1],
      label: "改行を挟んだプロトコル",
      note: "空白や制御文字を正規化せず、文字列の先頭だけを見ているフィルターを洗い出します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    '<code>href.startsWith("javascript:")</code> のような文字列比較だけでは、HTML エンティティや制御文字を使った亜種を見逃すことがあります。',
  ],
  defense: [
    "検証より先に正規化が必要です。ブラウザが解釈するのと同じ基準でデコードし、許可したプロトコルだけを通してください。",
    "Markdown、リンクのプレビュー、埋め込みカードなど、リンクを作るすべてのレンダラーが同じ URL ポリシーを使っているか確認してください。",
    "デコードのルールを自前で実装せず、ブラウザの URL パーサー（<code>new URL()</code>）に任せて、結果の <code>protocol</code> だけを比較してください。タブや改行などの文字は、パーサーがブラウザと同じ方法で取り除きます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "编码绕过 javascript: 协议校验",
  summary:
    "检查能否用 HTML 实体、控制字符或大小写混写绕过对 javascript: URL 的校验。",
  checks: [
    "确认校验 URL 属性前会先解码实体并去除控制字符",
    "确认用 http、https、mailto 等白名单校验协议",
    "确认渲染器与净化器使用相同的规范化规则",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "HTML 实体编码的协议",
      note: "检查是否先解码属性值，再校验协议。",
    },
    {
      ...payloads[1],
      label: "插入换行的协议",
      note: "用于找出只做前缀匹配、没有规范化空白和控制字符的过滤器。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    '只做 <code>href.startsWith("javascript:")</code> 这样的字符串判断，会漏掉用 HTML 实体或控制字符构造的变体。',
  ],
  defense: [
    "先规范化，再校验。按浏览器的解析规则解码之后，只放行允许的协议。",
    "确认 Markdown、链接预览、嵌入卡片等所有会生成链接的渲染器都用同一套 URL 策略。",
    "不要自己实现解码规则，交给浏览器的 URL 解析器（<code>new URL()</code>），然后只比较结果里的 <code>protocol</code>。制表符、换行等字符，解析器会按浏览器的方式去掉。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
