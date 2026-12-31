import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "markdown source",
    value: "[click me](javascript:alert('markdown-xss'))",
  },
  {
    label: "rendered anchor",
    value:
      "<a href=\"javascript:alert('markdown-xss')\">markdown-rendered link</a>",
  },
];

const ko: IScenarioPageI18n = {
  title: "Markdown 링크 XSS",
  summary:
    "Markdown, MDX, 에디터 렌더러가 링크 URL, 원본 HTML, 이미지 URL을 안전하게 정규화하고 sanitize하는지 확인합니다.",
  checks: [
    "Markdown 렌더링 후 최종 HTML을 다시 sanitize하는지 확인",
    "링크 URL은 프로토콜 허용 목록으로 검증하는지 확인",
    "원본 HTML을 허용하는 옵션이 켜져 있는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "Markdown 원문",
      note: "Markdown 소스를 저장하는 에디터에 붙여 넣고 렌더러 결과의 href를 확인합니다.",
    },
    {
      ...payloads[1],
      label: "변환된 링크 HTML",
      note: "Markdown 렌더러가 만든 최종 HTML을 sanitizer가 다시 검증하는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "Markdown은 안전한 텍스트 포맷처럼 보이지만, 렌더링 결과는 결국 HTML입니다. 링크와 이미지 URL 정책이 느슨하면 <code>javascript:</code> 같은 스킴이 살아남을 수 있습니다.",
  ],
  defense: [
    "ProseMirror, Markdown, MDX, 리치 텍스트 렌더러는 저장 형식과 출력 형식이 다를 수 있습니다. 저장 전 sanitize만 믿지 말고 최종 출력 HTML 기준으로도 검증하세요.",
    "원본 HTML 허용, 커스텀 노드 렌더러, 임베드 확장 기능은 각각 별도의 공격면입니다. 플러그인마다 허용 태그와 URL 정책을 문서화해 두세요.",
    "원본 HTML 옵션은 필요 없으면 끄세요. markdown-it은 <code>html: false</code>가 기본값이고, react-markdown은 rehype-raw를 넣지 않으면 원본 HTML을 렌더링하지 않습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Markdown link XSS",
  summary:
    "Check whether Markdown, MDX, or editor renderers safely normalize and sanitize link URLs, raw HTML, and image URLs.",
  checks: [
    "Sanitize the final HTML after Markdown rendering",
    "Validate link URLs against a protocol allowlist",
    "Check whether raw HTML support is enabled",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Paste this into a Markdown-backed editor and inspect the rendered href.",
    },
    {
      ...payloads[1],
      note: "Check whether the sanitizer re-validates the final HTML the renderer produces.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "Markdown looks like harmless text, but what it renders to is HTML. A lax URL policy for links and images lets schemes such as <code>javascript:</code> through.",
  ],
  defense: [
    "ProseMirror, Markdown, MDX, and rich-text renderers often have different storage and output formats. Validate the final rendered HTML, not just the saved input.",
    "Raw HTML, custom node renderers, and embed extensions are separate attack surfaces. Document the allowed tags and URL policy for each plugin.",
    "Turn off raw HTML unless you need it. markdown-it defaults to <code>html: false</code>, and react-markdown does not render raw HTML unless you add rehype-raw.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "Markdown リンクの XSS",
  summary:
    "Markdown、MDX、エディタのレンダラーが、リンクの URL、生の HTML、画像の URL を安全に正規化してサニタイズするか確認します。",
  checks: [
    "Markdown を変換した最終的な HTML を、もう一度サニタイズするか確認",
    "リンクの URL をプロトコルの許可リストで検証するか確認",
    "生の HTML を許可するオプションが有効になっていないか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "Markdown の原文",
      note: "Markdown を保存するエディタに貼り付け、変換後の href を確認します。",
    },
    {
      ...payloads[1],
      label: "変換後のリンク HTML",
      note: "レンダラーが作った最終的な HTML を、サニタイザーが改めて検証するか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "Markdown は安全なテキストに見えますが、変換結果は HTML です。リンクや画像の URL ポリシーが甘いと、<code>javascript:</code> などが残ることがあります。",
  ],
  defense: [
    "ProseMirror、Markdown、MDX、リッチテキストのレンダラーは、保存形式と出力形式が異なることがあります。保存前のサニタイズだけに頼らず、最終的な HTML も検証してください。",
    "生の HTML の許可、カスタムノードのレンダラー、埋め込みの拡張機能は、それぞれ別の攻撃面です。プラグインごとに許可するタグと URL ポリシーを記録しておきましょう。",
    "生の HTML のオプションは、必要がなければ無効にしてください。markdown-it は <code>html: false</code> が既定値で、react-markdown は rehype-raw を追加しない限り生の HTML をレンダリングしません。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "Markdown 链接 XSS",
  summary:
    "检查 Markdown、MDX、编辑器的渲染器是否安全地规范化并净化链接 URL、原始 HTML 和图片 URL。",
  checks: [
    "确认 Markdown 渲染后会再次净化最终 HTML",
    "确认用协议白名单校验链接 URL",
    "确认是否开启了允许原始 HTML 的选项",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "Markdown 原文",
      note: "粘贴到保存 Markdown 的编辑器中，检查渲染后的 href。",
    },
    {
      ...payloads[1],
      label: "转换后的链接 HTML",
      note: "检查净化器是否会再次校验渲染器生成的最终 HTML。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "Markdown 看起来是安全的纯文本，但渲染结果仍是 HTML。如果链接和图片的 URL 策略不严，<code>javascript:</code> 等协议就可能被保留下来。",
  ],
  defense: [
    "ProseMirror、Markdown、MDX、富文本渲染器的存储格式和输出格式可能不同。不要只依赖保存前的净化，也要校验最终 HTML。",
    "允许原始 HTML、自定义节点渲染器、嵌入扩展都是独立的攻击面。建议为每个插件记录允许的标签和 URL 策略。",
    "用不到就关掉原始 HTML 选项。markdown-it 默认是 <code>html: false</code>，react-markdown 不添加 rehype-raw 就不会渲染原始 HTML。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
