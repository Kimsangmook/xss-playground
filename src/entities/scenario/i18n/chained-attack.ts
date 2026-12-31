import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "연속 공격 (피싱 + 전체 화면 + 리다이렉트)",
  summary:
    "가짜 로그인 화면, 샘플 데이터 제출, 내부 리다이렉트를 순서대로 시뮬레이션합니다.",
  actionLabels: {
    start: "모의 공격 시작",
    reset: "초기화",
    login: "샘플 데이터 제출",
  },
  logMessages: {
    step1: "[1/3] 가짜 로그인 화면 표시",
    step2: "[2/3] 샘플 데이터 제출: {email}",
    step2Notice: "실제 공격에서는 로그인 정보가 공격자에게 전송될 수 있습니다.",
    step3: "[3/3] 내부 리다이렉트 미리보기",
  },
  text: {
    overlayTitle: "모의 로그인 화면",
    overlayBody: "가짜 로그인 화면이며, 고정된 샘플 데이터만 표시합니다.",
    emailLabel: "샘플 이메일",
    passwordLabel: "샘플 비밀번호",
    pending: "리다이렉트 미리보기 준비 중…",
  },
  explanation: [
    "iframe이 로드되자마자 화면 전체를 덮어 서비스 UI로 위장합니다. 사용자는 여전히 신뢰하는 사이트 안에 있다고 생각하기 쉽습니다.",
    "사용자가 입력한 로그인 정보는 iframe으로 들어가고, 실제 공격에서는 공격자 서버로 전송됩니다.",
    "전송 직후 원래 페이지로 리다이렉트하면 사용자는 로그인을 한 번 더 했다고만 생각해 이상 징후를 놓치기 쉽습니다.",
    "각 단계는 SOP를 우회하지 않아도 동작하는 브라우저 API만 사용합니다.",
  ],
  defense: [
    "호스트 허용 목록이나 엄격한 sandbox로 임의 호스트의 iframe을 차단하는 것이 가장 효과적입니다.",
    "한 단계만 끊어도 체인 전체가 실패합니다. 임베드 크기를 고정해 화면을 덮지 못하게 하고, sandbox에서 <code>allow-top-navigation</code>을 빼 리다이렉트를 막고, 임베드 안에서는 로그인 정보를 요구하지 않는다고 사용자에게 안내하세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Chained attack (phishing + fullscreen + redirect)",
  summary:
    "Simulate a fake sign-in screen, a sample-data submission, and the internal redirect that follows.",
  actionLabels: {
    start: "Start simulation",
    reset: "Reset",
    login: "Submit sample data",
  },
  logMessages: {
    step1: "[1/3] show the simulated sign-in screen",
    step2: "[2/3] submit sample data: {email}",
    step2Notice: "In a real attack, credentials could be sent to an attacker.",
    step3: "[3/3] preview the internal redirect",
  },
  text: {
    overlayTitle: "Simulated sign-in",
    overlayBody: "This screen uses fixed sample sign-in data.",
    emailLabel: "Sample email",
    passwordLabel: "Sample password",
    pending: "Preparing the redirect preview…",
  },
  explanation: [
    "As soon as the iframe loads, a fullscreen overlay impersonates the service UI, so the user still believes they're on the trusted site.",
    "Whatever the user types goes to the iframe's own origin, and in a real attack it would be sent on to the attacker's server.",
    "Redirecting the top window back to the real site right after capture makes it look like a routine second sign-in, so nothing seems off.",
    "Each step uses only browser APIs that work without breaking the same-origin policy.",
  ],
  defense: [
    "A host allowlist or a strict sandbox that keeps arbitrary-host iframes out is the single most effective defense.",
    "Break any one step and the whole chain fails. Fix the embed size so it cannot cover the page, leave <code>allow-top-navigation</code> out of sandbox to stop the redirect, and tell users that sign-in details are never requested inside an embed.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "連鎖攻撃（フィッシング + フルスクリーン + リダイレクト）",
  summary:
    "模擬ログイン画面、サンプルデータの送信、内部リダイレクトの流れをシミュレーションします。",
  actionLabels: {
    start: "シミュレーション開始",
    reset: "リセット",
    login: "サンプルデータを送信",
  },
  logMessages: {
    step1: "[1/3] 模擬ログイン画面を表示",
    step2: "[2/3] サンプルデータを送信: {email}",
    step2Notice: "実際の攻撃では認証情報が攻撃者に送信される可能性があります。",
    step3: "[3/3] 内部リダイレクトをプレビュー",
  },
  text: {
    overlayTitle: "模擬ログイン画面",
    overlayBody: "この画面には固定のサンプルデータが表示されます。",
    emailLabel: "サンプルのメールアドレス",
    passwordLabel: "サンプルのパスワード",
    pending: "リダイレクトのプレビューを準備中…",
  },
  explanation: [
    "iframe が開くとすぐに画面全体を覆い、サービスの画面に見せかけます。ユーザーは信頼しているサイトにいるつもりのままになりがちです。",
    "入力された認証情報は iframe 側に渡り、実際の攻撃では攻撃者のサーバーへ送信されます。",
    "送信の直後に元のページへリダイレクトすると、ユーザーはログインし直しただけだと思い、異変に気づきにくくなります。",
    "どの段階も、SOP を回避しなくても動くブラウザ API だけを使います。",
  ],
  defense: [
    "ホストの許可リストや厳格な sandbox で任意ホストの iframe をブロックするのが最も効果的です。",
    "どれか一つの段階を止めれば、チェーン全体が成立しません。埋め込みのサイズを固定して画面を覆えないようにし、sandbox から <code>allow-top-navigation</code> を外して遷移を止め、埋め込み内でログイン情報を求めることはないとユーザーに周知してください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "链式攻击（钓鱼 + 全屏 + 重定向）",
  summary: "依次模拟伪造的登录页、提交示例数据和站内重定向。",
  actionLabels: {
    start: "开始模拟",
    reset: "重置",
    login: "提交示例数据",
  },
  logMessages: {
    step1: "[1/3] 显示伪造的登录页",
    step2: "[2/3] 提交示例数据: {email}",
    step2Notice: "真实攻击中，账号密码可能被发送给攻击者。",
    step3: "[3/3] 预览站内重定向",
  },
  text: {
    overlayTitle: "模拟登录页",
    overlayBody: "此页面只显示固定的示例数据。",
    emailLabel: "示例邮箱",
    passwordLabel: "示例密码",
    pending: "正在准备重定向预览…",
  },
  explanation: [
    "iframe 一加载就铺满整个页面，伪装成网站自身的界面。用户往往仍以为自己在可信的网站里。",
    "用户输入的账号密码会落到 iframe 里；在真实攻击中会被发送到攻击者的服务器。",
    "发送后立即跳回原页面，用户往往以为只是又登录了一次，很难察觉异常。",
    "每一步用到的都是无需绕过同源策略就能调用的浏览器 API。",
  ],
  defense: [
    "用域名白名单或严格的 sandbox 拦住任意来源的 iframe，是最有效的防御。",
    "只要切断其中一步，整条攻击链就会失效。固定嵌入内容的尺寸，让它无法铺满页面；在 sandbox 中去掉 <code>allow-top-navigation</code> 以阻止跳转；并告知用户，嵌入内容里不会要求输入登录信息。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
