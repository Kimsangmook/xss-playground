import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "지연 실행 페이로드",
  summary:
    "카운트다운이 끝난 뒤 리다이렉트, postMessage, 폼 제출이 일어나는 과정을 시뮬레이션합니다.",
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
    actionLabel: "동작",
    delayLabel: "지연(초)",
    actionTopRedirect: "top.location 리다이렉트",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "외부로 폼 제출",
    actionOpenPopup: "window.open",
    autoHeading: "임베드 카운트다운 예시",
    autoBody:
      "이 예시는 지연 시간을 5초로 설정합니다. 임베드에서 카운트다운 시작 버튼을 클릭하면 시뮬레이션이 시작됩니다.",
  },
  log: {
    countdown: "{delay}초 카운트다운 시작 — 동작: {action}",
    cancelled: "취소됨",
    firing: "모의 동작: {action}",
    postMessage: "모의 부모 창으로 postMessage 전송 미리보기",
    formSubmitted: "샘플 데이터를 외부 폼으로 제출하는 과정 미리보기",
    popupResult: "팝업 열기 미리보기",
  },
  explanation: [
    "저장형 XSS나 임베드 공격은 페이지 로드 직후보다 사용자가 경계를 푼 뒤에 실행될 때 더 위험합니다.",
    "지연 실행은 보안 리뷰에서 놓치기 쉽습니다. 저장 직후만 확인하지 말고 몇 초 뒤, 사용자 인터랙션 뒤, 재방문 시에도 실행되는지 확인해야 합니다.",
  ],
  defense: [
    "출력할 때 위험한 코드를 제거하거나, CSP, sandbox, 메시지 검증으로 실행 경로를 막았는지 확인합니다.",
    "지연 실행은 실행 시점만 다를 뿐 방어 지점은 같습니다. 저장 시점이 아니라 출력 시점에 인코딩하고 sanitize하면 과거에 저장된 값까지 함께 막을 수 있습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Delayed payload",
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
      "This example uses a five-second delay. Click Start countdown in the embed to begin.",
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
    "Stored XSS and embed-based attacks are more dangerous when they fire after the user has let their guard down, not right at page load.",
    "Delayed execution is easy to miss in a security review. Don't just check the first render: test a few seconds later, after user interaction, and on a return visit.",
  ],
  defense: [
    "Confirm that the payload is stripped at render time, or that CSP, sandbox, and message validation close off its execution paths.",
    "Delayed execution only changes the timing; you stop it in the same place. Encode and sanitize on output rather than on save, and values stored in the past are covered too.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "遅延実行ペイロード",
  summary:
    "カウントダウンの後に、リダイレクト、postMessage、フォーム送信が起きる流れをシミュレーションします。",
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
    actionLabel: "動作",
    delayLabel: "遅延(秒)",
    actionTopRedirect: "top.location のリダイレクト",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "外部へのフォーム送信",
    actionOpenPopup: "window.open",
    autoHeading: "埋め込みカウントダウンの例",
    autoBody:
      "この例では遅延を 5 秒に設定しています。埋め込み内の「カウントダウン開始」ボタンをクリックすると始まります。",
  },
  log: {
    countdown: "{delay} 秒のカウントダウンを開始 — 動作: {action}",
    cancelled: "キャンセルしました",
    firing: "模擬アクション: {action}",
    postMessage: "模擬の親ウィンドウへの postMessage のプレビュー",
    formSubmitted: "サンプルデータを外部フォームに送信する流れのプレビュー",
    popupResult: "ポップアップ表示のプレビュー",
  },
  explanation: [
    "蓄積型 XSS や埋め込みによる攻撃は、ページの読み込み直後よりも、ユーザーが警戒を解いた後に実行されるほうが危険です。",
    "遅延実行はセキュリティレビューで見落とされがちです。保存直後だけでなく、数秒後、ユーザー操作後、再訪問時にも実行されないか確認してください。",
  ],
  defense: [
    "出力時に危険なコードを取り除くか、CSP、sandbox、メッセージの検証で実行経路をふさいだかを確認します。",
    "遅延実行は実行のタイミングが違うだけで、対策すべき箇所は同じです。保存時ではなく出力時にエンコードとサニタイズを行えば、過去に保存された値も一緒に防げます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "延迟执行的 payload",
  summary: "模拟倒计时结束后发生重定向、postMessage 或表单提交的过程。",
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
    actionLabel: "操作",
    delayLabel: "延迟（秒）",
    actionTopRedirect: "top.location 跳转",
    actionPostMessage: "parent.postMessage",
    actionFormSubmit: "向外部提交表单",
    actionOpenPopup: "window.open",
    autoHeading: "嵌入式倒计时示例",
    autoBody: "此示例的延迟为 5 秒。点击嵌入页面中的“开始倒计时”即可启动。",
  },
  log: {
    countdown: "开始 {delay} 秒倒计时 — 操作: {action}",
    cancelled: "已取消",
    firing: "模拟操作: {action}",
    postMessage: "预览向模拟父窗口发送 postMessage",
    formSubmitted: "预览向外部提交示例表单数据",
    popupResult: "预览打开弹窗",
  },
  explanation: [
    "存储型 XSS 和嵌入式攻击如果不在页面加载时立刻触发，而是等用户放松警惕后才触发，危害更大。",
    "延迟执行在安全评审中很容易被漏掉。不要只看首次渲染，还要检查几秒后、用户交互后以及再次访问时的表现。",
  ],
  defense: [
    "确认输出时已清除危险代码，或已用 CSP、sandbox、消息校验堵住了执行路径。",
    "延迟执行只是触发时机不同，该防的位置是一样的。在输出时（而不是入库时）做编码和净化，历史数据也能一并防住。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
