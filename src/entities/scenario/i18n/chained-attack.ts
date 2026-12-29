import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "체인 공격 (피싱 + 풀스크린 + redirect)",
  summary:
    "가상 로그인 화면, 예시 데이터 제출, 내부 리다이렉트를 순서대로 시뮬레이션합니다.",
  actionLabels: {
    start: "모의 체인 시작",
    reset: "리셋",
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
    overlayBody:
      "이 화면은 가상 로그인에서 사용하는 고정 예시 데이터를 보여줍니다.",
    emailLabel: "예시 이메일",
    passwordLabel: "예시 비밀번호",
    pending: "리다이렉트 미리보기 준비 중…",
  },
  explanation: [
    "iframe 임베드 후 즉시 풀스크린 오버레이로 서비스 UI 를 위장합니다. 사용자는 여전히 신뢰하는 사이트 안에 있다고 느낄 수 있습니다.",
    "사용자가 자격증명을 입력하면 값은 iframe 의 자기 origin 으로 흐르고, 실제 공격에서는 공격자 서버로 전송됩니다.",
    '전송 직후 top redirect 로 원래 페이지를 다시 열면 사용자는 "로그인 한 번 했네" 정도로 받아들이고 이상 징후를 놓치기 쉽습니다.',
    "각 단계는 SOP 를 깨지 않고도 동작 가능한 브라우저 API 만 사용합니다.",
    "host allowlist 또는 엄격한 sandbox 정책으로 임의 호스트 iframe 자체를 막는 것이 가장 큰 효과를 냅니다.",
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
    "A host allowlist or strict sandbox that blocks arbitrary-host iframes is the most effective single defense.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "連鎖攻撃 (フィッシング + フルスクリーン + redirect)",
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
    "iframe 読み込み直後にフルスクリーン風のオーバーレイでサービス UI を偽装します。ユーザーは信頼しているサイト内にいると感じやすくなります。",
    "認証情報を入力すると値は iframe 自身の origin に流れ、実攻撃では攻撃者サーバーに送信されます。",
    "取得直後に top redirect で本物のページへ戻すと、ユーザーは単に一度ログインしただけだと受け取りがちです。",
    "各ステップは Same-Origin Policy を破らずに動作し得るブラウザ API だけで構成されています。",
    "任意ホスト iframe を host allowlist や厳格な sandbox で止めることが最も効果的です。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "链式攻击（钓鱼 + 全屏 + redirect）",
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
    "iframe 加载后立即用全屏覆盖层冒充服务 UI，用户仍然会感觉自己在可信站点内。",
    "用户输入凭据后，数据进入 iframe 自己的 origin；在真实攻击中会被发送到攻击者服务器。",
    "捕获后马上 top redirect 回真实页面，用户容易以为只是正常重新登录了一次。",
    "每一步都只使用不需要突破 Same-Origin Policy 的浏览器 API。",
    "通过 host allowlist 或严格 sandbox 阻止任意主机 iframe，是最有效的单点防护。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
