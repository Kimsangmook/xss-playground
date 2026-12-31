import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "전체 화면을 덮는 가짜 화면",
  summary:
    "iframe을 화면 전체에 배치하고 부모 사이트와 비슷한 화면을 그려 사용자를 속이는 시나리오입니다.",
  actionLabels: {
    showOverlay: "가짜 화면 띄우기",
    tryRealFs: "브라우저 전체 화면 API 호출",
    clearLog: "로그 초기화",
    login: "로그인",
    closePoc: "(가짜 화면 닫기)",
  },
  logMessages: {
    tryFs: "document.documentElement.requestFullscreen() 시도",
    fsEntered: "전체 화면으로 전환했습니다",
    blocked: "차단됨: {message}",
  },
  text: {
    callout:
      "실제 공격에서는 부모 페이지의 CSS로 iframe이 화면 전체를 덮게 합니다. iframe 안에는 어떤 화면이든 그릴 수 있어 진짜 서비스처럼 꾸밀 수 있습니다.",
    overlayTitle: "Example Workspace — 본인 인증이 필요합니다",
    overlayBody:
      "서비스 정책이 변경되어 다시 로그인해야 합니다. (이 화면은 가짜입니다)",
    emailLabel: "이메일",
    passwordLabel: "비밀번호",
  },
  explanation: [
    "iframe의 위치와 크기는 부모 페이지가 결정합니다. 임의의 iframe을 넓은 영역에 배치하면 진짜 화면처럼 위장할 수 있습니다.",
    "브라우저 전체 화면 API에는 사용자 제스처가 필요하지만, DOM으로 화면을 덮는 데는 필요하지 않습니다.",
  ],
  defense: [
    "임베드 iframe의 크기는 부모 페이지가 고정하고, 사용자가 <code>position</code>이나 <code>z-index</code> 같은 스타일을 정하지 못하게 하세요. iframe은 스스로 자기 영역 밖을 덮을 수 없습니다.",
    '<code>allowfullscreen</code>과 <code>allow="fullscreen"</code>을 주지 않으면 전체 화면 API도 막힙니다. 임베드 주변에 외부 콘텐츠라는 표시를 두면 위장을 알아차리기 쉽습니다.',
  ],
};

const en: IScenarioPageI18n = {
  title: "Fullscreen overlay impersonation",
  summary:
    "Stretch an iframe over the whole screen and render a UI that mimics the parent site to trick the user.",
  actionLabels: {
    showOverlay: "Show fake service overlay",
    tryRealFs: "Call the real Fullscreen API",
    clearLog: "Clear log",
    login: "Sign in",
    closePoc: "(close PoC)",
  },
  logMessages: {
    tryFs: "try document.documentElement.requestFullscreen()",
    fsEntered: "entered fullscreen",
    blocked: "blocked: {message}",
  },
  text: {
    callout:
      "In a real attack, the parent page's CSS positions the iframe to cover the whole screen. The iframe can render any UI it likes, so it can pass for the real service.",
    overlayTitle: "Example Workspace — re-authentication required",
    overlayBody:
      "Please sign in again due to a security policy change. (This is a fake screen.)",
    emailLabel: "Email",
    passwordLabel: "Password",
  },
  explanation: [
    "The parent page decides where an iframe sits and how big it is. Give an arbitrary iframe a large area and it can pass itself off as the real UI.",
    "The real Fullscreen API requires a user gesture, but a plain DOM overlay can be drawn without one.",
  ],
  defense: [
    "Let the parent page fix the size of an embedded iframe, and do not let users set styles such as <code>position</code> or <code>z-index</code>. An iframe cannot cover anything outside its own box on its own.",
    'Without <code>allowfullscreen</code> and <code>allow="fullscreen"</code>, the Fullscreen API is blocked as well. Marking the embed as external content makes impersonation easier to notice.',
  ],
};

const ja: IScenarioPageI18n = {
  title: "画面全体を覆う偽の画面",
  summary:
    "iframe を画面全体に配置し、親サイトに似た画面を表示してユーザーをだますシナリオです。",
  actionLabels: {
    showOverlay: "偽の画面を表示",
    tryRealFs: "ブラウザの Fullscreen API を呼び出す",
    clearLog: "ログをクリア",
    login: "ログイン",
    closePoc: "（偽の画面を閉じる）",
  },
  logMessages: {
    tryFs: "document.documentElement.requestFullscreen() を試行",
    fsEntered: "フルスクリーンに切り替わりました",
    blocked: "ブロックされました: {message}",
  },
  text: {
    callout:
      "実際の攻撃では、親ページの CSS で iframe が画面全体を覆うようにします。iframe の中にはどのような画面も表示できるため、本物のサービスのように見せかけられます。",
    overlayTitle: "Example Workspace — 本人確認が必要です",
    overlayBody:
      "ポリシーの変更に伴い、再度ログインが必要です。（この画面は偽物です）",
    emailLabel: "メールアドレス",
    passwordLabel: "パスワード",
  },
  explanation: [
    "iframe の位置とサイズは親ページが決めます。任意の iframe を広い領域に配置できると、本物の画面を装えます。",
    "ブラウザの Fullscreen API にはユーザー操作が必要ですが、DOM で画面を覆うだけなら必要ありません。",
  ],
  defense: [
    "埋め込む iframe のサイズは親ページが固定し、ユーザーが <code>position</code> や <code>z-index</code> などのスタイルを指定できないようにしてください。iframe は自分の領域の外を自力で覆うことはできません。",
    '<code>allowfullscreen</code> と <code>allow="fullscreen"</code> を付けなければ、Fullscreen API も使えなくなります。埋め込みの周囲に外部コンテンツであることを表示すると、偽装に気づきやすくなります。',
  ],
};

const zh: IScenarioPageI18n = {
  title: "覆盖整个屏幕的假页面",
  summary: "把 iframe 铺满屏幕，并显示类似父网站的界面来欺骗用户。",
  actionLabels: {
    showOverlay: "显示假页面",
    tryRealFs: "调用浏览器的 Fullscreen API",
    clearLog: "清空日志",
    login: "登录",
    closePoc: "（关闭假页面）",
  },
  logMessages: {
    tryFs: "尝试 document.documentElement.requestFullscreen()",
    fsEntered: "已进入全屏",
    blocked: "已拦截: {message}",
  },
  text: {
    callout:
      "真实攻击会用父页面的 CSS 让 iframe 铺满屏幕。iframe 中可以显示任何界面，因此能伪装成真实服务。",
    overlayTitle: "Example Workspace — 需要验证身份",
    overlayBody: "由于服务政策变更，请重新登录。（这是假页面）",
    emailLabel: "邮箱",
    passwordLabel: "密码",
  },
  explanation: [
    "iframe 的位置和大小由父页面决定。如果允许任意 iframe 占据较大区域，就可能伪装成真实页面。",
    "浏览器的 Fullscreen API 需要用户手势，但用 DOM 覆盖页面则不需要。",
  ],
  defense: [
    "嵌入的 iframe 尺寸应由父页面固定，不要让用户指定 <code>position</code>、<code>z-index</code> 等样式。iframe 自身无法覆盖自己区域以外的内容。",
    '不加 <code>allowfullscreen</code> 和 <code>allow="fullscreen"</code>，Fullscreen API 也无法调用。在嵌入内容周围标明它是外部内容，用户更容易发现伪装。',
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
