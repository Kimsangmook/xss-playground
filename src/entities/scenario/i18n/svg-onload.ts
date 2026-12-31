import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "svg onload",
    value:
      '<svg onload="alert(\'xss-playground\')" xmlns="http://www.w3.org/2000/svg"></svg>',
  },
  {
    label: "math annotation-xml",
    value:
      '<math><annotation-xml encoding="text/html"><svg onload="alert(\'xss-playground\')"></svg></annotation-xml></math>',
  },
];

const ko: IScenarioPageI18n = {
  title: "SVG / MathML 이벤트 속성",
  summary:
    "SVG, MathML 같은 비 HTML 네임스페이스 태그의 이벤트 속성과 중첩 HTML이 필터를 우회하는지 확인합니다.",
  checks: [
    "svg/math 태그를 허용할 필요가 있는지 확인",
    "네임스페이스 안의 이벤트 속성과 중첩 HTML이 제거되는지 확인",
    "태그 이름만 보는 블랙리스트가 아닌 구조적 HTML 필터를 쓰는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "script 태그 없이 onload 이벤트만으로 실행되는 대표적인 SVG 페이로드입니다.",
    },
    {
      ...payloads[1],
      note: "HTML 파서의 경계와 네임스페이스를 느슨하게 처리하는 필터를 찾을 때 사용합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "SVG / MathML은 HTML과 다른 네임스페이스를 쓰기 때문에 느슨한 필터가 태그 구조나 이벤트 속성을 놓치는 경우가 있습니다.",
  ],
  defense: [
    "실제 서비스에서 SVG가 꼭 필요하지 않다면 제거하는 편이 단순하고 안전합니다.",
    "허용해야 한다면 태그, 속성, URL 속성을 모두 구조적으로 검증하세요.",
    "사용자가 업로드한 SVG를 보여 줘야 한다면 문서에 인라인으로 넣지 말고 <code>&lt;img src&gt;</code>로 불러오세요. 이미지로 불러온 SVG 안의 스크립트는 실행되지 않습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "SVG / MathML onload payload",
  summary:
    "Check whether event attributes and nested HTML in non-HTML namespaces such as SVG and MathML slip past weak filters.",
  checks: [
    "Check whether you actually need to allow svg/math tags",
    "Check that event attributes and nested HTML inside namespaces are removed",
    "Use structural HTML filtering instead of a tag-name blocklist",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "The classic SVG payload: it runs through onload, no script tag needed.",
    },
    {
      ...payloads[1],
      note: "Useful for finding filters that are sloppy about parser boundaries and namespaces.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "SVG / MathML use namespaces different from HTML, so weak filters can miss their structure and event attributes.",
  ],
  defense: [
    "If your service does not actually need SVG, the simplest and safest option is to remove it.",
    "If you must allow it, validate tags, attributes, and URL attributes structurally.",
    "If you must show user-uploaded SVG, load it with <code>&lt;img src&gt;</code> instead of inlining it in the document. Scripts inside an SVG loaded as an image do not run.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "SVG / MathML のイベント属性",
  summary:
    "SVG や MathML など、HTML 以外の名前空間にあるイベント属性や入れ子の HTML がフィルターをすり抜けないか確認します。",
  checks: [
    "svg/math タグを本当に許可する必要があるか確認",
    "名前空間内のイベント属性と入れ子の HTML が取り除かれるか確認",
    "タグ名だけを見るブラックリストではなく、構造を解析する HTML フィルターを使っているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "script タグなしで、onload イベントだけで実行される代表的な SVG ペイロードです。",
    },
    {
      ...payloads[1],
      note: "HTML パーサーの境界や名前空間の扱いが甘いフィルターを見つけるときに使います。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "SVG / MathML は HTML と異なる名前空間を使うため、弱いフィルターがタグ構造やイベント属性を見落とすことがあります。",
  ],
  defense: [
    "実サービスで SVG が不要なら、除去するのが単純で安全です。",
    "許可する必要がある場合は、タグ、属性、URL 属性をすべて構造的に検証してください。",
    "ユーザーがアップロードした SVG を表示する必要があるなら、ドキュメントにインラインで埋め込まず <code>&lt;img src&gt;</code> で読み込んでください。画像として読み込んだ SVG の中のスクリプトは実行されません。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "SVG / MathML 事件属性",
  summary:
    "检查 SVG、MathML 等非 HTML 命名空间的事件属性和嵌套 HTML 能否绕过不严格的过滤。",
  checks: [
    "确认是否真的需要允许 svg/math 标签",
    "确认命名空间中的事件属性和嵌套 HTML 是否被移除",
    "确认使用解析结构的 HTML 过滤器，而不是只看标签名的黑名单",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "无需 script 标签，仅靠 onload 事件即可运行的典型 SVG payload。",
    },
    {
      ...payloads[1],
      note: "用于找出对 HTML 解析器边界和命名空间处理不严的过滤器。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "SVG / MathML 使用与 HTML 不同的命名空间，弱过滤器可能遗漏其结构和事件属性。",
  ],
  defense: [
    "如果业务上并不需要 SVG，最简单也最安全的做法是直接移除。",
    "如果必须允许，要对标签、属性和 URL 属性逐一做结构化校验。",
    "如果必须显示用户上传的 SVG，不要内联到文档中，而是用 <code>&lt;img src&gt;</code> 加载。作为图片加载的 SVG 中的脚本不会执行。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
