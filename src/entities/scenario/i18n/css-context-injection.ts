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
    "사용자 입력이 style 태그, style 속성, CSS URL 토큰으로 들어갈 때 파서 탈출이나 위험 URL이 남는지 확인합니다.",
  checks: [
    "사용자 입력을 style 태그 내부에 직접 삽입하지 않는지 확인",
    "style 속성을 허용한다면 CSS 프로퍼티와 url() 스킴을 허용 목록으로 제한하는지 확인",
    "HTML sanitizer가 CSS 파서 경계까지 안전하게 처리하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "style 태그 닫기",
      note: "사용자 값이 style 태그 내부에 들어가는 경우 태그 탈출 여부를 확인합니다.",
    },
    {
      ...payloads[1],
      label: "CSS url() 값",
      note: "최신 브라우저에서는 대부분 막히지만, sanitizer가 CSS URL을 정규화하는지 확인할 수 있습니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "CSS 자체가 곧바로 JavaScript를 실행하지 않는 환경이 많아졌지만, <code>&lt;/style&gt;</code> 탈출은 여전히 HTML 파서 경계 문제입니다.",
    "스타일 속성을 허용하면 레이아웃 변조, clickjacking 보조, 원격 리소스 요청 같은 부작용도 함께 검토해야 합니다.",
  ],
  defense: [
    "필요한 CSS 속성만 허용 목록으로 허용하고, <code>url()</code>은 별도 URL 정책으로 정규화한 뒤 검증하세요.",
    "색이나 크기처럼 형식이 정해진 값만 받아 검증하고, style 문자열을 조립하는 대신 미리 만든 클래스나 <code>element.style.setProperty()</code>로 적용하세요.",
    "CSP <code>style-src</code>에서 <code>'unsafe-inline'</code>을 빼면 주입된 style 태그와 style 속성이 적용되지 않습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "CSS / style context injection",
  summary:
    "Check parser breakouts and risky URL tokens when user input enters style tags, style attributes, or CSS URLs.",
  checks: [
    "Verify that user input is not inserted directly inside style tags",
    "If style attributes are allowed, restrict CSS properties and url() schemes with an allowlist",
    "Verify that the HTML sanitizer safely handles CSS parser boundaries",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Use this when untrusted text is inserted inside a style element.",
    },
    {
      ...payloads[1],
      note: "Mostly blocked by modern browsers, but useful for checking CSS URL normalization.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "Modern browsers block many old CSS-to-JavaScript tricks, but <code>&lt;/style&gt;</code> breakouts are still HTML parser boundary issues.",
    "Allowing style attributes can still enable layout manipulation, clickjacking support, and remote resource requests.",
  ],
  defense: [
    "Allow only the CSS properties you need, and validate <code>url()</code> values through a dedicated URL policy.",
    "Accept only values with a fixed format, such as a color or a size, validate them, and apply them through predefined classes or <code>element.style.setProperty()</code> instead of building a style string.",
    "Without <code>'unsafe-inline'</code> in the CSP <code>style-src</code>, injected style tags and style attributes are not applied.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "CSS / style への挿入",
  summary:
    "ユーザー入力が style タグ、style 属性、CSS の URL に入るとき、パーサーの境界を抜け出したり危険な URL が残ったりしないか確認します。",
  checks: [
    "ユーザー入力を style タグ内へ直接挿入していないか確認",
    "style 属性を許可する場合、CSS プロパティと url() のスキームを許可リストで制限するか確認",
    "HTML サニタイザーが CSS パーサーとの境界も安全に扱うか確認",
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
      note: "最近のブラウザーではほとんどブロックされますが、サニタイザーが CSS の URL を正規化するかを確認できます。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "CSS から直接 JavaScript が実行される環境は少なくなりましたが、<code>&lt;/style&gt;</code> による脱出は今も HTML パーサーの境界の問題です。",
    "style 属性を許可すると、レイアウトの改ざん、クリックジャッキングの補助、外部リソースの読み込みといった影響も検討する必要があります。",
  ],
  defense: [
    "必要な CSS プロパティだけを許可リストに入れ、<code>url()</code> は専用の URL ポリシーで正規化してから検証してください。",
    "色やサイズのように形式の決まった値だけを受け取って検証し、style の文字列を組み立てる代わりに、用意したクラスや <code>element.style.setProperty()</code> で適用してください。",
    "CSP の <code>style-src</code> から <code>'unsafe-inline'</code> を外すと、注入された style タグと style 属性は適用されません。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "CSS / style 注入",
  summary:
    "检查用户输入进入 style 标签、style 属性或 CSS URL 时，是否能跳出解析器边界或留下危险 URL。",
  checks: [
    "确认用户输入不会直接插入 style 标签内部",
    "如允许 style 属性，确认用允许列表限制 CSS 属性和 url() 的协议",
    "确认 HTML 净化器也能安全处理 CSS 解析器的边界",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "关闭 style 标签",
      note: "用于测试不可信值进入 style 元素内部时是否能逃逸标签。",
    },
    {
      ...payloads[1],
      label: "CSS url() 值",
      note: "现代浏览器大多会阻止，但可用来检查净化器是否规范化 CSS URL。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "如今 CSS 很少能直接运行 JavaScript，但用 <code>&lt;/style&gt;</code> 逃逸仍是 HTML 解析器边界的问题。",
    "允许 style 属性还可能带来布局篡改、辅助点击劫持和加载远程资源等影响。",
  ],
  defense: [
    "只把必需的 CSS 属性放入允许列表，并用单独的 URL 策略规范化后再校验 <code>url()</code>。",
    "只接受颜色、尺寸这类格式固定的值并加以校验，不要拼接 style 字符串，而是通过预先定义的类或 <code>element.style.setProperty()</code> 应用。",
    "CSP 的 <code>style-src</code> 中去掉 <code>'unsafe-inline'</code> 后，注入的 style 标签和 style 属性都不会生效。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
