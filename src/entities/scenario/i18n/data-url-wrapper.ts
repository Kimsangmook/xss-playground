import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "iframe data document",
    value:
      "<iframe src=\"data:text/html,<script>parent.postMessage({type:'DATA_URL_XSS'},'*')</script>\"></iframe>",
  },
  {
    label: "object data document",
    value:
      "<object data=\"data:text/html,<script>alert('data-url-xss')</script>\"></object>",
  },
];

const ko: IScenarioPageI18n = {
  title: "data: URL로 만든 문서",
  summary:
    "iframe, object, embed, 링크 미리보기의 URL 속성에 data:text/html이 허용되어 별도 HTML 문서가 실행되는지 확인합니다.",
  checks: [
    "src/data/href 같은 URL 속성에서 data: 스킴을 기본 차단하는지 확인",
    "허용이 필요하다면 MIME type을 이미지 등으로 좁히는지 확인",
    "iframe, object, embed 태그가 sandbox 없이 HTML 문서를 만들 수 있는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "iframe 안의 data 문서",
      note: "data: URL로 생성된 하위 문서가 script를 실행하고 부모와 통신할 수 있는지 확인합니다.",
    },
    {
      ...payloads[1],
      label: "object 안의 data 문서",
      note: "iframe이 아닌 다른 태그에서도 data: URL이 남는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "<code>data:text/html</code>은 URL처럼 보이지만, 브라우저는 이를 새 HTML 문서로 엽니다.",
    "DOMPurify 같은 sanitizer에서 태그는 허용하면서 URL 스킴을 넓게 열어두면 iframe/object/embed 조합이 위험해질 수 있습니다.",
  ],
  defense: [
    "임베드 기능은 태그 허용 목록만으로 부족합니다. URL 프로토콜, 호스트 허용 목록, sandbox, referrer 정책을 함께 설계하세요.",
    "최상위 창을 <code>data:</code> URL로 이동시키는 것은 최신 브라우저가 막지만, iframe, object, embed 안의 <code>data:</code> 문서는 여전히 열릴 수 있습니다. <code>data:</code>는 이미지 MIME 타입만 허용하고, 사용자가 넣는 iframe에는 sandbox를 붙이세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "data: URL wrapper",
  summary:
    "Check whether data:text/html is allowed in wrapper URL attributes such as iframe, object, embed, or link previews.",
  checks: [
    "Block data: by default in URL attributes such as src, data, and href",
    "If data: is required, restrict it by MIME type, such as images only",
    "Check whether wrapper tags can create unsandboxed HTML documents",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks whether a data: child document can execute script and message its parent.",
    },
    {
      ...payloads[1],
      note: "Checks data: URL survival outside iframe tags as well.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "<code>data:text/html</code> looks like a URL, but the browser can treat it as a fresh HTML document.",
    "A sanitizer can allow a tag while accidentally leaving its URL policy too broad, making iframe/object/embed combinations dangerous.",
  ],
  defense: [
    "Embed features need URL protocol policy, host allowlists, sandbox, and referrer policy in addition to tag allowlists.",
    "Modern browsers block navigating the top-level window to a <code>data:</code> URL, but a <code>data:</code> document inside an iframe, object, or embed can still load. Allow <code>data:</code> only for image MIME types, and add sandbox to any iframe a user can insert.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "data: URL で作る文書",
  summary:
    "iframe、object、embed、リンクのプレビューの URL 属性で data:text/html が許可され、別の HTML 文書が実行されるか確認します。",
  checks: [
    "src、data、href などの URL 属性で、data: を既定でブロックするか確認",
    "許可が必要な場合、MIME タイプを画像などに限定するか確認",
    "iframe、object、embed が sandbox なしで HTML 文書を作れるか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "iframe 内の data 文書",
      note: "data: URL で作られた文書がスクリプトを実行し、親と通信できるか確認します。",
    },
    {
      ...payloads[1],
      label: "object 内の data 文書",
      note: "iframe 以外のタグでも data: URL が残るか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "<code>data:text/html</code> は URL に見えますが、ブラウザーは新しい HTML 文書として開きます。",
    "DOMPurify などのサニタイザーでタグを許可したまま URL のスキームを広く認めると、iframe、object、embed が危険になります。",
  ],
  defense: [
    "埋め込み機能はタグの許可リストだけでは不十分です。URL のプロトコル、ホストの許可リスト、sandbox、リファラーポリシーを合わせて設計してください。",
    "最上位のウィンドウを <code>data:</code> URL に移動させることは最近のブラウザーが止めますが、iframe、object、embed 内の <code>data:</code> 文書は今も開かれることがあります。<code>data:</code> は画像の MIME タイプだけを許可し、ユーザーが入れる iframe には sandbox を付けてください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "用 data: URL 创建的文档",
  summary:
    "检查 iframe、object、embed、链接预览的 URL 属性是否允许 data:text/html，从而运行另一个 HTML 文档。",
  checks: [
    "确认 src、data、href 等 URL 属性默认阻止 data:",
    "如必须允许，确认把 MIME 类型限制为图片等",
    "确认 iframe、object、embed 能否在没有 sandbox 时创建 HTML 文档",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "iframe 中的 data 文档",
      note: "检查由 data: URL 创建的文档能否运行脚本并与父页面通信。",
    },
    {
      ...payloads[1],
      label: "object 中的 data 文档",
      note: "检查 iframe 以外的标签是否也会保留 data: URL。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "<code>data:text/html</code> 看起来像 URL，但浏览器会把它作为新的 HTML 文档打开。",
    "DOMPurify 等净化器如果允许标签，却对 URL 协议限制过宽，iframe、object、embed 就会变得危险。",
  ],
  defense: [
    "嵌入功能只有标签允许列表是不够的，还要一并设计 URL 协议、主机允许列表、sandbox 和 referrer 策略。",
    "现代浏览器会阻止把顶层窗口跳转到 <code>data:</code> URL，但 iframe、object、embed 中的 <code>data:</code> 文档仍可能打开。<code>data:</code> 只允许图片 MIME 类型，并给用户插入的 iframe 加上 sandbox。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
