import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "style tag breakout",
    value: "</style><img src=x onerror=\"alert('css-context-xss')\"><style>",
  },
  {
    label: "style url token",
    value:
      "<div style=\"background-image:url(javascript:alert('css-url-xss'))\">css url probe</div>",
  },
];

const ko: IScenarioPageI18n = {
  title: "CSS / style 컨텍스트 삽입",
  summary:
    "사용자 입력이 style 태그, style 속성, CSS url() 값에 들어갈 때 파서 컨텍스트를 탈출하거나 위험한 URL이 남는지 확인합니다.",
  checks: [
    "사용자 입력을 style 태그 내부에 직접 삽입하지 않는지 확인",
    "style 속성을 허용한다면 CSS 속성과 url() 스킴을 허용 목록으로 제한하는지 확인",
    "HTML sanitizer가 CSS 파서 경계까지 안전하게 처리하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "style 태그 닫기",
      note: "사용자 입력값이 style 태그 내부에 들어갈 때 태그를 탈출할 수 있는지 확인합니다.",
    },
    {
      ...payloads[1],
      label: "CSS url() 값",
      note: "최신 브라우저에서는 대부분 막히지만, sanitizer가 CSS URL을 정규화하는지 확인할 수 있습니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "이제 CSS만으로 JavaScript가 실행되는 환경은 드물지만, <code>&lt;/style&gt;</code> 탈출은 여전히 HTML 파서 경계 문제입니다.",
    "style 속성을 허용하면 레이아웃 변조, 클릭재킹 보조, 외부 리소스 요청 같은 부작용도 함께 검토해야 합니다.",
  ],
  defense: [
    "필요한 CSS 속성만 허용 목록에 넣고, <code>url()</code>은 별도 URL 정책으로 정규화한 뒤 검증하세요.",
    "색이나 크기처럼 형식이 정해진 값만 받아 검증하고, style 문자열을 조립하는 대신 미리 만든 클래스나 <code>element.style.setProperty()</code>로 적용하세요.",
    "CSP <code>style-src</code>에서 <code>'unsafe-inline'</code>을 빼면 주입된 style 태그와 style 속성이 적용되지 않습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "CSS / style context injection",
  summary:
    "Check for parser breakouts and dangerous URLs when user input lands in a style tag, a style attribute, or a CSS url().",
  checks: [
    "Verify that user input is never inserted directly into a style tag",
    "If style attributes are allowed, restrict CSS properties and url() schemes with an allowlist",
    "Verify that the HTML sanitizer safely handles CSS parser boundaries",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks whether untrusted text placed inside a style element can break out of the tag.",
    },
    {
      ...payloads[1],
      note: "Mostly blocked by modern browsers, but useful for checking whether your sanitizer normalizes CSS URLs.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "Modern browsers block many old CSS-to-JavaScript tricks, but <code>&lt;/style&gt;</code> breakouts are still HTML parser boundary issues.",
    "Allowing style attributes still opens the door to layout tampering, clickjacking helpers, and requests to remote resources.",
  ],
  defense: [
    "Allowlist only the CSS properties you need, and normalize <code>url()</code> values and validate them against a dedicated URL policy.",
    "Accept only values with a fixed format, such as a color or a size, validate them, and apply them through predefined classes or <code>element.style.setProperty()</code> instead of building a style string.",
    "Drop <code>'unsafe-inline'</code> from the CSP <code>style-src</code> and injected style tags and style attributes are no longer applied.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "CSS / style への挿入",
  summary:
    "ユーザー入力が style タグ、style 属性、CSS の url() に入るとき、パーサーのコンテキストを抜け出せたり、危険な URL が残ったりしないか確認します。",
  checks: [
    "ユーザー入力を style タグ内に直接挿入していないか確認",
    "style 属性を許可する場合、CSS プロパティと url() のスキームを許可リストで制限しているか確認",
    "HTML サニタイザーが CSS パーサーとの境界も安全に処理しているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "style タグを閉じる",
      note: "信頼できない値が style 要素に入ったとき、タグを抜け出せるか確認します。",
    },
    {
      ...payloads[1],
      label: "CSS の url() 値",
      note: "最近のブラウザではほとんどブロックされますが、サニタイザーが CSS の URL を正規化するかを確認できます。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "CSS から直接 JavaScript が実行される環境は少なくなりましたが、<code>&lt;/style&gt;</code> によるタグの脱出は、今も HTML パーサーの境界で起きる問題です。",
    "style 属性を許可すると、レイアウトの改ざん、クリックジャッキングの補助、外部リソースの読み込みといった影響も検討する必要があります。",
  ],
  defense: [
    "必要な CSS プロパティだけを許可リストに入れ、<code>url()</code> は専用の URL ポリシーで正規化してから検証してください。",
    "色やサイズのように形式の決まった値だけを受け取って検証し、style の文字列を組み立てる代わりに、用意したクラスや <code>element.style.setProperty()</code> で適用してください。",
    "CSP の <code>style-src</code> から <code>'unsafe-inline'</code> を外すと、注入された style タグと style 属性は適用されません。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "CSS / style 上下文注入",
  summary:
    "检查用户输入落入 style 标签、style 属性或 CSS url() 时，能否逃逸出解析上下文，或留下危险的 URL。",
  checks: [
    "确认用户输入不会直接插入 style 标签内部",
    "如允许 style 属性，确认用白名单限制 CSS 属性和 url() 的协议",
    "确认 HTML 净化器也能安全处理 CSS 解析器的边界",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "闭合 style 标签",
      note: "检查不可信的值进入 style 元素内部时能否闭合标签并逃逸。",
    },
    {
      ...payloads[1],
      label: "CSS url() 值",
      note: "现代浏览器大多会阻止，但可用来检查净化器是否规范化 CSS URL。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "如今靠 CSS 直接执行 JavaScript 的环境已经很少，但用 <code>&lt;/style&gt;</code> 闭合标签逃逸，仍然是 HTML 解析边界上的问题。",
    "放开 style 属性，还要考虑篡改布局、辅助点击劫持、请求外部资源等副作用。",
  ],
  defense: [
    "只把必需的 CSS 属性加入白名单；<code>url()</code> 则先规范化，再按单独的 URL 策略校验。",
    "只接受颜色、尺寸这类格式固定的值并加以校验，不要拼接 style 字符串，而是通过预先定义的类或 <code>element.style.setProperty()</code> 应用。",
    "CSP 的 <code>style-src</code> 中去掉 <code>'unsafe-inline'</code> 后，注入的 style 标签和 style 属性都不会生效。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
