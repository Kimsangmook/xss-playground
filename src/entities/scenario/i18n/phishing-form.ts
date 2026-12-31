import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "가짜 로그인 폼 (피싱)",
  summary:
    "iframe 안에 부모 사이트처럼 보이는 로그인 폼을 그려 입력값을 가로채는 수법을 살펴봅니다.",
  actionLabels: {
    submit: "로그인",
    clearLog: "로그 초기화",
  },
  logMessages: {
    captured: "모의 로그: email={email} password={password}",
    notice:
      "입력 필드는 예시 값으로 고정되어 있으며, 어떤 값도 전송하지 않습니다.",
  },
  text: {
    callout:
      "실제 공격에서는 이 iframe을 부모 페이지의 모달이나 로그인 영역처럼 배치합니다. 사용자는 도메인이 attacker.example이라는 것을 알아채기 어렵습니다.",
    formHeading: "가짜 로그인 폼",
    emailLabel: "이메일",
    passwordLabel: "비밀번호",
    logsHeading: "모의 로그",
    emailPlaceholder: "you@example.com",
  },
  explanation: [
    "iframe 안의 폼은 자기 origin의 페이지이므로 어떤 화면이든 그릴 수 있고, 입력값을 자기 서버로 보낼 수 있습니다. SOP로는 막을 수 없습니다.",
    '<code>sandbox="allow-scripts"</code>만 줘도 폼 제출은 막히지만, JS로 값을 수집해 fetch로 전송할 수는 있습니다. <code>sandbox=""</code>이어야 JS도 막힙니다.',
  ],
  defense: [
    "가장 확실한 방법은 iframe으로 열 수 있는 호스트를 허용 목록으로 제한하는 것입니다.",
    "사용자가 삽입한 임베드는 크기를 제한하고 테두리나 출처 표시로 외부 콘텐츠임을 알리세요. 그러면 서비스의 로그인 화면으로 위장하기 어렵습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Fake login form (phishing)",
  summary:
    "Render a login form that mimics the parent site inside an iframe and capture what the user types on the iframe's own origin.",
  actionLabels: {
    submit: "Sign in",
    clearLog: "Clear log",
  },
  logMessages: {
    captured: "Example log: email={email} password={password}",
    notice:
      "The fields are locked to example values, and nothing is sent anywhere.",
  },
  text: {
    callout:
      "In a real attack this iframe would be placed inside the parent page to look like the service's own modal or login area. The user has no easy way to notice the domain is attacker.example.",
    formHeading:
      "Fake login form (free to draw anything inside its own origin)",
    emailLabel: "Email",
    passwordLabel: "Password",
    logsHeading: "Example log",
    emailPlaceholder: "you@example.com",
  },
  explanation: [
    "The form inside the iframe is just a page on its own origin, so it can render any UI and submit values to its own server. SOP doesn't help here.",
    'Even <code>sandbox="allow-scripts"</code> blocks native form submit, but JS can still collect the values and send them out with fetch. Only <code>sandbox=""</code> blocks JS too.',
  ],
  defense: [
    "The strongest mitigation is a host allowlist for iframe src.",
    "Limit the size of user-supplied embeds and mark them as external content with a border or a source label. That makes them hard to pass off as your sign-in screen.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "偽のログインフォーム（フィッシング）",
  summary:
    "iframe の中に親サイトのようなログインフォームを表示し、入力値を盗む手口を確認します。",
  actionLabels: {
    submit: "ログイン",
    clearLog: "ログをクリア",
  },
  logMessages: {
    captured: "ログ例: email={email} password={password}",
    notice: "入力欄はサンプル値に固定されており、値は一切送信しません。",
  },
  text: {
    callout:
      "実際の攻撃では、この iframe を親ページのモーダルやログイン欄のように配置します。ドメインが attacker.example であることに、ユーザーは気づきにくくなります。",
    formHeading: "偽のログインフォーム",
    emailLabel: "メールアドレス",
    passwordLabel: "パスワード",
    logsHeading: "ログ例",
    emailPlaceholder: "you@example.com",
  },
  explanation: [
    "iframe 内のフォームは iframe 自身のオリジンのページなので、どんな画面でも描画でき、入力値を自身のサーバーに送信できます。SOP では防げません。",
    '<code>sandbox="allow-scripts"</code> だけでもフォーム送信は止まりますが、JS で値を集めて fetch で送ることはできます。<code>sandbox=""</code> なら JS も止まります。',
  ],
  defense: [
    "最も確実な対策は、iframe で開けるホストを許可リストで制限することです。",
    "ユーザーが追加した埋め込みはサイズを制限し、枠線や提供元の表示で外部コンテンツだと分かるようにしてください。サービスのログイン画面に見せかけにくくなります。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "假登录表单（钓鱼）",
  summary: "了解攻击者如何在 iframe 中仿造父站点的登录表单来窃取输入。",
  actionLabels: {
    submit: "登录",
    clearLog: "清空日志",
  },
  logMessages: {
    captured: "示例日志: email={email} password={password}",
    notice: "输入框固定为示例值，不会发送任何内容。",
  },
  text: {
    callout:
      "真实攻击会把此 iframe 放在父页面中，伪装成弹窗或登录区域。用户很难发现域名是 attacker.example。",
    formHeading: "假登录表单",
    emailLabel: "邮箱",
    passwordLabel: "密码",
    logsHeading: "示例日志",
    emailPlaceholder: "you@example.com",
  },
  explanation: [
    "iframe 中的表单属于它自己的源，因此可以渲染任何界面，并把输入发送到自己的服务器。SOP 无法阻止这一点。",
    '仅使用 <code>sandbox="allow-scripts"</code> 会阻止表单提交，但 JS 仍可收集输入并通过 fetch 发送。设为 <code>sandbox=""</code> 才能同时阻止 JS。',
  ],
  defense: [
    "最可靠的做法是用白名单限制 iframe 可以加载的域名。",
    "限制用户插入的嵌入内容的尺寸，并用边框或来源标识表明它是外部内容，这样就很难伪装成站点自己的登录页面。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
