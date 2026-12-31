import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "nickname attribute breakout",
    value: '" autofocus onfocus="alert(\'nickname-xss\')" x="',
  },
  {
    label: "icon renderer HTML",
    value: "<img src=x onerror=\"alert('profile-icon-xss')\">",
  },
];

const ko: IScenarioPageI18n = {
  title: "프로필 닉네임 / 아이콘 렌더링 XSS",
  summary:
    "닉네임, 상태 메시지, 아이콘 URL처럼 사소해 보이는 프로필 필드가 속성/HTML 컨텍스트에서 실행 가능한 코드가 되는지 확인합니다.",
  checks: [
    "닉네임은 textContent로만 렌더링되는지 확인",
    "속성에 넣는 값이 속성 컨텍스트에 맞게 인코딩되는지 확인",
    "아이콘 URL을 URL 객체로 파싱한 뒤 호스트와 프로토콜 허용 목록으로 검증하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "닉네임으로 속성 탈출",
      note: "닉네임이 title, aria-label, value 같은 속성에 들어갈 때 따옴표 탈출을 확인합니다.",
    },
    {
      ...payloads[1],
      label: "아이콘 영역의 HTML",
      note: "아이콘/배지/프로필 꾸미기 필드를 dangerouslySetInnerHTML로 그리는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "프로필 필드는 화면 곳곳에서 재사용됩니다. 댓글, 알림, 관리자 목록, 공유 카드처럼 렌더링 위치가 많아서 한 곳만 누락돼도 저장형 XSS로 이어질 수 있습니다.",
  ],
  defense: [
    "닉네임은 HTML이 아니라 텍스트입니다. React/DOM의 기본 텍스트 렌더링을 유지하고, 별도 formatter가 <code>dangerouslySetInnerHTML</code>을 쓰지 않는지 확인하세요.",
    "아이콘은 URL 검증이 핵심입니다. 사용자가 입력한 아이콘 URL을 그대로 <code>src</code>, CSS URL, innerHTML로 넘기지 말고, 프로토콜/호스트/콘텐츠 타입을 검증하세요.",
    "저장할 때 길이와 허용 문자를 제한하더라도 출력할 때의 인코딩은 따로 필요합니다. 프로필을 보여 주는 모든 화면이 같은 컴포넌트를 쓰게 하면 누락이 줄어듭니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Profile nickname / icon rendering XSS",
  summary:
    "Check whether small profile fields such as nicknames, status text, or icon URLs become executable code in attribute or HTML contexts.",
  checks: [
    "Render nicknames with textContent only",
    "Encode values according to the attribute context before placing them in attributes",
    "Validate icon URLs with URL parsing plus host/protocol allowlists",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Checks quote breakout when a nickname is placed inside title, aria-label, or value attributes.",
    },
    {
      ...payloads[1],
      note: "Checks whether icon, badge, or profile decoration fields are rendered with dangerouslySetInnerHTML.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "Profile fields are reused everywhere: comments, notifications, admin lists, share cards. One missed rendering path can become stored XSS.",
  ],
  defense: [
    "A nickname is text, not HTML. Stick with the default text rendering in React and the DOM, and make sure no formatter falls back to <code>dangerouslySetInnerHTML</code>.",
    "For icons, it comes down to URL validation. Do not pass user-provided icon URLs directly into <code>src</code>, CSS URLs, or innerHTML without protocol, host, and content-type checks.",
    "Limiting length and allowed characters at save time does not replace encoding at output time. Having every screen that shows a profile use the same component reduces missed paths.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "プロフィールのニックネーム / アイコンの XSS",
  summary:
    "ニックネーム、ステータスメッセージ、アイコンの URL といった小さな項目が、属性や HTML のコンテキストで実行可能なコードにならないか確認します。",
  checks: [
    "ニックネームを textContent だけで表示しているか確認",
    "属性に入れる値が、属性に合った形でエンコードされるか確認",
    "アイコンの URL を解析し、ホストとプロトコルの許可リストで検証するか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "ニックネームで属性から脱出",
      note: "ニックネームが title、aria-label、value などの属性に入るとき、引用符から脱出できるか確認します。",
    },
    {
      ...payloads[1],
      label: "アイコン欄の HTML",
      note: "アイコン、バッジ、プロフィールの装飾を dangerouslySetInnerHTML で表示していないか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "プロフィールの項目は、コメント、通知、管理者用の一覧、共有カードなど多くの場所で使われます。1 か所でも漏れがあると蓄積型 XSS につながります。",
  ],
  defense: [
    "ニックネームは HTML ではなくテキストです。React や DOM の標準のテキストレンダリングをそのまま使い、整形処理が <code>dangerouslySetInnerHTML</code> を使っていないか確認してください。",
    "アイコンは URL の検証が重要です。入力された URL をそのまま <code>src</code>、CSS の URL、innerHTML に渡さず、プロトコル、ホスト、コンテンツタイプを検証してください。",
    "保存時に長さや使える文字を制限しても、出力時のエンコードは別に必要です。プロフィールを表示するすべての画面で同じコンポーネントを使うと、漏れが減ります。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "个人资料昵称 / 图标的 XSS",
  summary:
    "检查昵称、状态文本、图标 URL 等看似不起眼的资料字段，在属性或 HTML 上下文中是否会变成可执行代码。",
  checks: [
    "确认昵称只通过 textContent 显示",
    "确认放入属性的值按属性规则编码",
    "确认解析图标 URL，并用域名和协议白名单校验",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "用昵称逃逸属性",
      note: "检查昵称进入 title、aria-label、value 等属性时能否逃逸引号。",
    },
    {
      ...payloads[1],
      label: "图标位置的 HTML",
      note: "检查图标、徽章、资料装饰字段是否使用 dangerouslySetInnerHTML 渲染。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "资料字段会在评论、通知、管理员列表、分享卡片等大量位置复用。漏掉任何一处都可能变成存储型 XSS。",
  ],
  defense: [
    "昵称是文本，不是 HTML。请保留 React 和 DOM 默认的文本渲染，并确认格式化代码没有使用 <code>dangerouslySetInnerHTML</code>。",
    "图标的关键是校验 URL。不要把用户输入的 URL 直接传给 <code>src</code>、CSS URL 或 innerHTML，应校验协议、域名和内容类型。",
    "即使保存时限制了长度和允许的字符，输出时仍需单独编码。让所有显示资料的页面使用同一个组件，可以减少遗漏。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
