import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: {
    beacon: string;
    fetch: string;
    sampleClick: string;
    sampleKey: string;
    clearLog: string;
  };
  log: {
    clickCapture: string;
    keyCapture: string;
    sendingBeacon: string;
    beaconResult: string;
    sendingFetch: string;
    fetchStatus: string;
  };
  text: { referrerLabel: string; uaLabel: string };
  explanation: string[];
}

const ko: IPageText = {
  title: "sendBeacon / fetch로 외부 전송",
  summary:
    "iframe에서 외부로 데이터를 보내는 과정을 예시 데이터로 시뮬레이션합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    beacon: "sendBeacon 모의 전송",
    fetch: "fetch 모의 전송",
    sampleClick: "예시 클릭 추가",
    sampleKey: "예시 키 입력 추가",
    clearLog: "로그 초기화",
  },
  log: {
    clickCapture: "예시 클릭 좌표: x={x} y={y}",
    keyCapture: "예시 키 입력: {key}",
    sendingBeacon: "sendBeacon 모의 요청 → {endpoint}",
    beaconResult: "모의 결과: 전송 대기열에 추가",
    sendingFetch: "fetch POST 모의 요청 → {endpoint}",
    fetchStatus: "모의 응답: HTTP 200",
  },
  text: {
    referrerLabel: "document.referrer (예시)",
    uaLabel: "navigator.userAgent (예시)",
  },
  explanation: [
    "iframe 안에서 일어나는 클릭과 키 입력은 iframe이 자유롭게 수집할 수 있습니다. 가짜 입력란을 두면 사용자가 입력한 비밀번호도 공격자 서버로 전송할 수 있습니다.",
    "<code>document.referrer</code>로 부모 페이지의 origin이나 경로를 알 수 있습니다(Referrer-Policy에 따라 다릅니다). 어떤 문서나 게시글, 대시보드에 임베드됐는지 추적할 수 있습니다.",
  ],
  defense: [
    '실제 데이터 유출에 가장 가까운 시나리오입니다. <code>sandbox=""</code>로 JS 실행을 차단하거나, 허용 목록에 있는 신뢰할 수 있는 도메인만 로드하세요.',
    'iframe에 <code>referrerpolicy="no-referrer"</code>를 지정하면 임베드된 문서가 부모 페이지의 URL을 알 수 없습니다. 비밀번호 같은 값은 임베드 안에서 입력받지 않는다는 점을 서비스 화면에서 알리세요.',
  ],
};

const en: IPageText = {
  title: "navigator.sendBeacon / fetch exfiltration",
  summary: "Simulate how data could leave an iframe using sample values.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    beacon: "Simulate sendBeacon",
    fetch: "Simulate fetch",
    sampleClick: "Add sample click",
    sampleKey: "Add sample keystroke",
    clearLog: "Clear log",
  },
  log: {
    clickCapture: "Sample click: x={x} y={y}",
    keyCapture: "Sample keystroke: {key}",
    sendingBeacon: "Simulated sendBeacon → {endpoint}",
    beaconResult: "Simulated result: queued",
    sendingFetch: "Simulated fetch POST → {endpoint}",
    fetchStatus: "Simulated response: HTTP 200",
  },
  text: {
    referrerLabel: "document.referrer (sample)",
    uaLabel: "navigator.userAgent (sample)",
  },
  explanation: [
    "Clicks and keystrokes inside the iframe belong to its own origin, so it can capture them freely. A fake input field can harvest a password as the user types it and send it to the attacker’s server.",
    "<code>document.referrer</code> exposes the parent page’s origin or path (subject to Referrer-Policy), so the iframe can tell which document, post, or dashboard it’s embedded in.",
  ],
  defense: [
    'This is the scenario closest to real data exfiltration. Block JS entirely with <code>sandbox=""</code>, or restrict iframe src to an allowlist of trusted hosts.',
    'Adding <code>referrerpolicy="no-referrer"</code> to the iframe keeps the embedded document from learning the parent page\'s URL. Tell users on your own page that values such as passwords are never requested inside an embed.',
  ],
};

const ja: IPageText = {
  title: "sendBeacon / fetch による外部送信",
  summary: "サンプルデータで iframe からの外部送信をシミュレーションします。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    beacon: "sendBeacon の模擬送信",
    fetch: "fetch の模擬送信",
    sampleClick: "サンプルクリックを追加",
    sampleKey: "サンプルキー入力を追加",
    clearLog: "ログをクリア",
  },
  log: {
    clickCapture: "サンプルクリック: x={x} y={y}",
    keyCapture: "サンプルキー入力: {key}",
    sendingBeacon: "模擬 sendBeacon → {endpoint}",
    beaconResult: "模擬結果: 送信キューに追加",
    sendingFetch: "模擬 fetch POST → {endpoint}",
    fetchStatus: "模擬応答: HTTP 200",
  },
  text: {
    referrerLabel: "document.referrer（サンプル）",
    uaLabel: "navigator.userAgent（サンプル）",
  },
  explanation: [
    "iframe 内のクリックやキー入力は、その iframe が自由に収集できます。偽の入力欄を置けば、入力されたパスワードも攻撃者のサーバーに送信できます。",
    "<code>document.referrer</code> から親ページのオリジンやパスが分かります（Referrer-Policy によって異なります）。どの文書、投稿、ダッシュボードに埋め込まれたかを追跡できます。",
  ],
  defense: [
    '実際の情報流出に最も近いシナリオです。<code>sandbox=""</code> で JS の実行をブロックするか、許可リストにある信頼できるドメインだけを読み込んでください。',
    'iframe に <code>referrerpolicy="no-referrer"</code> を付けると、埋め込まれた文書は親ページの URL を取得できません。埋め込みの中でパスワードなどを入力させることはない、とサービスの画面で明示してください。',
  ],
};

const zh: IPageText = {
  title: "通过 sendBeacon / fetch 外传数据",
  summary: "使用示例数据模拟 iframe 向外发送信息的过程。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    beacon: "模拟 sendBeacon",
    fetch: "模拟 fetch",
    sampleClick: "添加示例点击",
    sampleKey: "添加示例按键",
    clearLog: "清空日志",
  },
  log: {
    clickCapture: "示例点击: x={x} y={y}",
    keyCapture: "示例按键: {key}",
    sendingBeacon: "模拟 sendBeacon → {endpoint}",
    beaconResult: "模拟结果: 已加入发送队列",
    sendingFetch: "模拟 fetch POST → {endpoint}",
    fetchStatus: "模拟响应: HTTP 200",
  },
  text: {
    referrerLabel: "document.referrer（示例）",
    uaLabel: "navigator.userAgent（示例）",
  },
  explanation: [
    "iframe 内部的点击和按键，iframe 自己可以随意收集。放一个假输入框，用户输入的密码也能被发到攻击者的服务器。",
    "通过 <code>document.referrer</code> 可以得知父页面的源或路径（取决于 Referrer-Policy），从而追踪 iframe 被嵌入到哪个文档、帖子或仪表盘。",
  ],
  defense: [
    '这是最接近真实数据泄露的场景。请用 <code>sandbox=""</code> 禁止 JS 执行，或用白名单只加载可信域名。',
    '给 iframe 加上 <code>referrerpolicy="no-referrer"</code>，嵌入的文档就拿不到父页面的 URL。请在产品页面上明确告知用户：嵌入内容里不会要求输入密码等信息。',
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
