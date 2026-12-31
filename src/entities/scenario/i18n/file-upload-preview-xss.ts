import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "SVG file body",
    value:
      '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(\'svg-file-xss\')"></svg>',
  },
  {
    label: "HTML file body",
    value:
      '<!doctype html><meta charset="utf-8"><script>alert("html-upload-xss")</script>',
  },
];

const ko: IScenarioPageI18n = {
  title: "파일 업로드 미리보기 XSS",
  summary:
    "업로드한 SVG, XML, HTML 파일을 미리보기로 렌더링할 때 파일에 포함된 코드가 실행되는지 확인합니다.",
  checks: [
    "업로드 파일을 같은 origin에서 HTML로 열지 않는지 확인",
    "SVG는 이미지로만 제공하거나 별도 다운로드 도메인, attachment 헤더를 사용하는지 확인",
    "MIME 스니핑 방지를 위해 Content-Type과 X-Content-Type-Options를 설정하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "SVG 파일 내용",
      note: "업로드된 SVG를 img로만 쓰는지, 인라인/object/embed로 렌더링하는지 확인합니다.",
    },
    {
      ...payloads[1],
      label: "HTML 파일 내용",
      note: "첨부파일 미리보기, 문서 변환, 관리자 검수 화면에서 HTML이 실행되는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "파일 업로드 XSS는 저장형 XSS와 비슷하지만, 첨부파일 미리보기, 다운로드 도메인, 운영자 검수 화면까지 위험이 넓어집니다.",
    "SVG는 이미지처럼 보이지만 XML 기반 문서라서 인라인 렌더링, object/embed, 잘못된 MIME 타입 때문에 파일에 포함된 코드가 실행될 수 있습니다.",
  ],
  defense: [
    "업로드된 파일은 되도록 쿠키가 없는 별도 도메인에서 제공하고, HTML이 화면에서 바로 실행되지 않도록 Content-Disposition과 MIME 정책을 고정하세요.",
    "파일 응답에 <code>Content-Security-Policy: sandbox</code>를 붙이면 HTML이나 SVG로 열리더라도 스크립트가 실행되지 않습니다. Content-Type은 확장자나 업로드 시 클라이언트가 보낸 값이 아니라 서버가 검증한 값으로 지정하세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "File upload preview XSS",
  summary:
    "Check whether active content runs when uploaded SVG, XML, or HTML files are rendered as previews.",
  checks: [
    "Do not open uploaded files as HTML on the same origin",
    "Serve SVG as an image only, or use a separate download domain / attachment headers",
    "Set Content-Type and X-Content-Type-Options to prevent MIME sniffing",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Check whether an uploaded SVG is only ever used in an img, or gets rendered inline or via object/embed.",
    },
    {
      ...payloads[1],
      note: "Check whether HTML runs in attachment previews, document converters, and admin review screens.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "File-upload XSS is a close cousin of stored XSS, but the attack surface extends to attachment previews, download domains, and admin review tools.",
    "SVG looks like an image, but it is an XML document. Inline rendering, object/embed, or a wrong MIME type can all let the script inside it run.",
  ],
  defense: [
    "Serve user uploads from a separate cookieless domain where possible, and pin Content-Disposition and the MIME type so HTML never renders inline.",
    "Adding <code>Content-Security-Policy: sandbox</code> to file responses stops scripts from running even if a file opens as HTML or SVG. Set Content-Type from what the server verified, not from the file extension or the value the client sent at upload.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "ファイルアップロードのプレビュー XSS",
  summary:
    "アップロードされた SVG、XML、HTML ファイルをプレビュー表示するとき、埋め込まれたコードが実行されるか確認します。",
  checks: [
    "アップロードされたファイルを同じオリジンで HTML として開いていないか確認",
    "SVG は画像としてだけ提供するか、別のダウンロード用ドメインや添付ヘッダーを使うか確認",
    "MIME スニッフィングを防ぐため、Content-Type と X-Content-Type-Options を設定しているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "SVG ファイルの内容",
      note: "アップロードされた SVG を img だけで使うか、インラインや object、embed で表示するか確認します。",
    },
    {
      ...payloads[1],
      label: "HTML ファイルの内容",
      note: "添付ファイルのプレビュー、文書変換、管理者の確認画面で HTML が実行されるか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "ファイルアップロードの XSS は蓄積型 XSS に似ていますが、添付ファイルのプレビュー、ダウンロード用ドメイン、管理者の確認画面にまで影響範囲が広がります。",
    "SVG は画像に見えますが、実体は XML 文書です。インライン表示、object や embed、誤った MIME タイプによって、埋め込まれたコードが実行されることがあります。",
  ],
  defense: [
    "アップロードされたファイルは、できるだけ Cookie のない別ドメインから提供し、HTML がその場で実行されないよう Content-Disposition と MIME の設定を固定してください。",
    "ファイルのレスポンスに <code>Content-Security-Policy: sandbox</code> を付けると、HTML や SVG として開かれてもスクリプトは実行されません。Content-Type は拡張子やアップロード時の値ではなく、サーバー側で検証した値で決めてください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "文件上传预览 XSS",
  summary: "检查预览上传的 SVG、XML、HTML 文件时，其中的代码是否会运行。",
  checks: [
    "确认不会在同源下把上传的文件作为 HTML 打开",
    "确认 SVG 仅作为图片提供，或使用独立的下载域名和附件响应头",
    "确认已设置 Content-Type 与 X-Content-Type-Options，防止 MIME 嗅探",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "SVG 文件内容",
      note: "检查上传的 SVG 是只用于 img，还是以内联、object 或 embed 方式渲染。",
    },
    {
      ...payloads[1],
      label: "HTML 文件内容",
      note: "检查附件预览、文档转换、后台审核页面是否会执行 HTML。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "文件上传 XSS 与存储型 XSS 类似，但攻击面会扩大到附件预览、下载域名和后台审核页面。",
    "SVG 看起来像图片，但它是 XML 文档。内联渲染、object 或 embed，以及错误的 MIME 类型都可能让其中的代码运行。",
  ],
  defense: [
    "上传的文件尽量放在没有 Cookie 的独立域名下，并固定 Content-Disposition 和 MIME 设置，避免 HTML 直接在页面中运行。",
    "给文件响应加上 <code>Content-Security-Policy: sandbox</code> 后，即使文件被当作 HTML 或 SVG 打开，脚本也不会执行。Content-Type 应以服务器校验后的结果为准，而不是扩展名或上传时客户端提交的值。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
