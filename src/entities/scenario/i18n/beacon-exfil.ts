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
  title: "navigator.sendBeacon / fetch exfiltration",
  summary: "iframe의 외부 전송 흐름을 예시 데이터로 시뮬레이션합니다.",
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
    "iframe 안에서 일어난 클릭/키 입력은 자기 origin 이라 자유롭게 수집할 수 있습니다. iframe 위에 가짜 입력 필드를 두면 사용자가 거기 친 비밀번호 그대로 attacker 서버로 보낼 수 있습니다.",
    "<code>document.referrer</code> 로 부모 페이지 URL 의 origin / path 까지 확인 가능합니다 (Referrer-Policy 에 따라 다름). 어떤 문서, 게시글, 대시보드에 임베드됐는지 추적할 수 있습니다.",
    "이 공격은 진짜 데이터 탈취에 가장 가깝습니다. 대응은 sandbox 빈 값으로 JS 자체를 막거나 호스트 allowlist 로 신뢰 도메인만 허용하는 것.",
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
    "Clicks and keystrokes happening inside the iframe belong to its own origin, so they can be captured freely. A fake input field can harvest the user's typed password and ship it out.",
    "<code>document.referrer</code> exposes the parent page's origin / path (subject to Referrer-Policy). You can tell exactly which document, post, or dashboard the iframe is embedded in.",
    'This is the closest thing to actual data exfiltration. Mitigations: <code>sandbox=""</code> blocks JS entirely, or restrict iframe src to a trusted host allowlist.',
  ],
};

const ja: IPageText = {
  title: "navigator.sendBeacon / fetch による exfiltration",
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
    referrerLabel: "document.referrer (サンプル)",
    uaLabel: "navigator.userAgent (サンプル)",
  },
  explanation: [
    "iframe 内で発生したクリックやキー入力はその iframe の origin に属するため、自由に収集できます。偽入力欄を置けばユーザーが入力したパスワードも収集できます。",
    "<code>document.referrer</code> から親ページの origin / path を確認できます (Referrer-Policy に依存)。どの文書、投稿、ダッシュボードに埋め込まれたか追跡できます。",
    'これは実データ送信に最も近いシナリオです。対策は <code>sandbox=""</code> で JS 自体を止めるか、host allowlist で信頼ドメインだけ許可することです。',
  ],
};

const zh: IPageText = {
  title: "navigator.sendBeacon / fetch 数据外传",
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
    referrerLabel: "document.referrer (示例)",
    uaLabel: "navigator.userAgent (示例)",
  },
  explanation: [
    "iframe 内发生的点击和键盘输入属于它自己的 origin，因此可以自由收集。放置假输入框时，用户输入的密码也可能被发送出去。",
    "<code>document.referrer</code> 可以暴露父页面的 origin / path（取决于 Referrer-Policy），从而知道 iframe 被嵌入在哪个文档、帖子或仪表盘中。",
    '这是最接近真实数据外传的场景。防护方式是用 <code>sandbox=""</code> 完全阻止 JS，或通过 host allowlist 只允许可信域名。',
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
