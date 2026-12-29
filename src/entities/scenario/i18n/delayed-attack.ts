import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "지연 / 자동 실행 페이로드",
  summary:
    "카운트다운 후 리다이렉트, postMessage, form submit 등의 동작을 시뮬레이션합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    start: "카운트다운 시작",
    remaining: "{n}초 남음",
    cancel: "취소",
    fireNow: "즉시 미리보기",
    clearLog: "로그 초기화",
  },
  text: {
    actionLabel: "액션",
    delayLabel: "지연(초)",
    actionTopRedirect: "top.location 리다이렉트",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "외부 form submit",
    actionOpenPopup: "window.open",
    autoHeading: "임베드 카운트다운 예시",
    autoBody:
      "예시는 5초를 설정합니다. 임베드에서 카운트다운 시작 버튼을 누르면 시뮬레이션이 시작됩니다.",
  },
  log: {
    countdown: "{delay}초 카운트다운 시작 — 액션 = {action}",
    cancelled: "취소됨",
    firing: "모의 동작: {action}",
    postMessage: "가상 부모 창으로 postMessage 전송 미리보기",
    formSubmitted: "예시 데이터의 외부 form 제출 미리보기",
    popupResult: "팝업 열기 미리보기",
  },
  explanation: [
    "저장형 XSS 나 임베드 공격은 페이지 로드 직후가 아니라 사용자가 신뢰를 형성한 뒤 실행될 때 더 위험합니다.",
    "지연 실행은 보안 리뷰에서 놓치기 쉽습니다. 저장 후 즉시 확인만 하지 말고 몇 초 뒤, 상호작용 뒤, 재방문 뒤 실행도 확인해야 합니다.",
    "방어는 렌더링 단계에서 payload 를 제거하거나, CSP / sandbox / message 검증으로 실행 표면을 막는 방식으로 확인합니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Delayed / auto-fire payload",
  summary:
    "Simulate a redirect, postMessage, or form submission after a countdown.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    start: "Start countdown",
    remaining: "{n}s left",
    cancel: "Cancel",
    fireNow: "Preview now",
    clearLog: "Clear log",
  },
  text: {
    actionLabel: "Action",
    delayLabel: "Delay (seconds)",
    actionTopRedirect: "top.location redirect",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "external form submit",
    actionOpenPopup: "window.open",
    autoHeading: "Embedded countdown example",
    autoBody:
      "This example sets a five-second delay. Select Start simulated countdown in the embed to begin.",
  },
  log: {
    countdown: "countdown started: {delay}s — action = {action}",
    cancelled: "cancelled",
    firing: "Simulated action: {action}",
    postMessage: "Preview postMessage to a simulated parent window",
    formSubmitted: "Preview external form submission with sample data",
    popupResult: "Preview opening a pop-up",
  },
  explanation: [
    "Stored XSS and embedded attacks are often more dangerous when they run after the user has developed trust, not immediately at page load.",
    "Delayed execution is easy to miss in review. Test a few seconds later, after interaction, and on revisit instead of only checking the first render.",
    "Defenses are validated either by removing the payload at render time or by closing execution surfaces with CSP, sandbox, and message validation.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "遅延 / 自動実行 payload",
  summary:
    "カウントダウン後のリダイレクト、postMessage、form 送信などをシミュレーションします。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    start: "カウントダウン開始",
    remaining: "残り {n} 秒",
    cancel: "キャンセル",
    fireNow: "今すぐプレビュー",
    clearLog: "ログをクリア",
  },
  text: {
    actionLabel: "アクション",
    delayLabel: "遅延(秒)",
    actionTopRedirect: "top.location redirect",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "外部 form submit",
    actionOpenPopup: "window.open",
    autoHeading: "埋め込みカウントダウンの例",
    autoBody:
      "この例では 5 秒の遅延を設定します。埋め込み内の模擬カウントダウン開始ボタンを押すと始まります。",
  },
  log: {
    countdown: "{delay}秒のカウントダウン開始 — action = {action}",
    cancelled: "キャンセルしました",
    firing: "模擬アクション: {action}",
    postMessage: "模擬の親ウィンドウへの postMessage のプレビュー",
    formSubmitted: "サンプルデータを使った外部 form 送信のプレビュー",
    popupResult: "ポップアップ表示のプレビュー",
  },
  explanation: [
    "Stored XSS や埋め込み攻撃は、ページ読み込み直後ではなくユーザーが信頼した後に動くとより危険です。",
    "遅延実行はレビューで見落としやすいため、初回描画だけでなく数秒後、操作後、再訪問後も確認します。",
    "対策はレンダリング時の payload 除去、または CSP / sandbox / message 検証で実行面を閉じることで確認できます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "延迟 / 自动触发 payload",
  summary: "模拟倒计时后的重定向、postMessage 或表单提交。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    start: "开始倒计时",
    remaining: "剩余 {n} 秒",
    cancel: "取消",
    fireNow: "立即预览",
    clearLog: "清空日志",
  },
  text: {
    actionLabel: "动作",
    delayLabel: "延迟（秒）",
    actionTopRedirect: "top.location 跳转",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "外部 form submit",
    actionOpenPopup: "window.open",
    autoHeading: "嵌入式倒计时示例",
    autoBody: "此示例设置五秒延迟。点击嵌入页面中的“开始模拟倒计时”即可启动。",
  },
  log: {
    countdown: "开始 {delay} 秒倒计时 — action = {action}",
    cancelled: "已取消",
    firing: "模拟操作: {action}",
    postMessage: "预览向模拟父窗口发送 postMessage",
    formSubmitted: "预览向外部提交示例表单数据",
    popupResult: "预览打开弹窗",
  },
  explanation: [
    "Stored XSS 和嵌入式攻击如果不是页面加载后立即执行，而是在用户建立信任后执行，风险会更高。",
    "延迟执行很容易在审查中漏掉。不要只检查首次渲染，还要检查几秒后、交互后和再次访问时的行为。",
    "防护可以通过渲染阶段移除 payload，或用 CSP / sandbox / message 校验关闭执行表面来验证。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
