import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "연속 공격 (피싱 + 전체 화면 + 리다이렉트)",
  summary:
    "가상 로그인 화면, 예시 데이터 제출, 내부 리다이렉트를 순서대로 시뮬레이션합니다.",
  actionLabels: {
    start: "모의 공격 시작",
    reset: "초기화",
    login: "예시 데이터 제출",
  },
  logMessages: {
    step1: "[1/3] 가상 로그인 화면 표시",
    step2: "[2/3] 예시 데이터 제출: {email}",
    step2Notice: "실제 공격에서는 자격증명이 공격자에게 전송될 수 있습니다.",
    step3: "[3/3] 내부 리다이렉트 미리보기",
  },
  text: {
    overlayTitle: "모의 로그인 화면",
    overlayBody: "가상 로그인 화면이며, 고정된 예시 데이터만 보여 줍니다.",
    emailLabel: "예시 이메일",
    passwordLabel: "예시 비밀번호",
    pending: "리다이렉트 미리보기 준비 중…",
  },
  explanation: [
    "iframe이 열리자마자 전체 화면을 덮어 서비스 화면으로 위장합니다. 사용자는 여전히 믿고 쓰는 사이트 안에 있다고 느낄 수 있습니다.",
    "사용자가 입력한 로그인 정보는 iframe으로 들어가고, 실제 공격에서는 공격자 서버로 전송됩니다.",
    "전송 직후 원래 페이지로 돌려보내면 사용자는 로그인을 한 번 더 했다고만 여기고 이상한 점을 놓치기 쉽습니다.",
    "각 단계는 SOP를 깨지 않고도 동작하는 브라우저 API만 사용합니다.",
  ],
  defense: [
    "호스트 허용 목록이나 엄격한 sandbox로 임의의 iframe을 막는 것이 가장 효과적입니다.",
    "한 단계만 끊어도 전체가 실패합니다. 임베드 크기를 고정해 화면을 덮지 못하게 하고, sandbox에서 <code>allow-top-navigation</code>을 빼 이동을 막고, 로그인 정보는 임베드 안에서 받지 않는다고 알리세요.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Chained attack (phishing + fullscreen + redirect)",
  summary:
    "Simulate a fake sign-in screen, sample data submission, and the resulting internal redirect.",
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
    "Right after the iframe loads, a fullscreen overlay impersonates the service UI, while the user still feels they are inside the trusted site.",
    "The user enters credentials; values flow to the iframe's own origin and would be sent to an attacker server in a real attack.",
    'Immediately after capture, a top redirect to the real site makes the flow feel like "I just signed in once."',
    "Each step uses browser APIs that can work without breaking Same-Origin Policy.",
  ],
  defense: [
    "A host allowlist or strict sandbox that blocks arbitrary-host iframes is the most effective single defense.",
    "Breaking any single step makes the whole chain fail. Fix the embed size so it cannot cover the page, leave <code>allow-top-navigation</code> out of sandbox to stop the redirect, and tell users that sign-in details are never requested inside an embed.",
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
    "iframe が開くとすぐに画面全体を覆い、サービスの画面に見せかけます。ユーザーは信頼しているサイトの中にいると感じ続けることがあります。",
    "入力した認証情報は iframe に渡り、実際の攻撃では攻撃者のサーバーに送られます。",
    "送信の直後に元のページへ戻すと、ユーザーはもう一度ログインしただけだと思い、異変を見落としがちです。",
    "どの段階も、SOP を破らずに動くブラウザー API だけを使います。",
  ],
  defense: [
    "ホストの許可リストや厳格な sandbox で任意の iframe を止めるのが最も効果的です。",
    "どれか一つの段階を止めれば、全体が失敗します。埋め込みのサイズを固定して画面を覆えないようにし、sandbox から <code>allow-top-navigation</code> を外して移動を止め、ログイン情報を埋め込みの中で求めることはないと知らせてください。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "连续攻击（钓鱼 + 全屏 + 重定向）",
  summary: "依次模拟虚假登录界面、示例数据提交和站内重定向。",
  actionLabels: {
    start: "开始模拟",
    reset: "重置",
    login: "提交示例数据",
  },
  logMessages: {
    step1: "[1/3] 显示模拟登录界面",
    step2: "[2/3] 提交示例数据: {email}",
    step2Notice: "真实攻击中，凭据可能会发送给攻击者。",
    step3: "[3/3] 预览站内重定向",
  },
  text: {
    overlayTitle: "模拟登录界面",
    overlayBody: "此界面显示固定的登录示例数据。",
    emailLabel: "示例邮箱",
    passwordLabel: "示例密码",
    pending: "正在准备重定向预览…",
  },
  explanation: [
    "iframe 打开后立即覆盖整个屏幕，伪装成服务页面。用户可能仍以为自己在信任的网站中。",
    "用户输入的登录信息会进入 iframe；在真实攻击中会被发送到攻击者的服务器。",
    "发送后立即返回原页面，用户往往以为只是又登录了一次，很难发现异常。",
    "每一步都只使用不突破 SOP 即可运行的浏览器 API。",
  ],
  defense: [
    "用主机允许列表或严格的 sandbox 阻止任意 iframe 最为有效。",
    "只要切断其中一步，整条链就会失败。固定嵌入内容的尺寸使其无法覆盖页面，在 sandbox 中去掉 <code>allow-top-navigation</code> 以阻止跳转，并告知用户嵌入内容中不会要求输入登录信息。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
