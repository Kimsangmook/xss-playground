import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: { request: string; show: string; clearLog: string };
  log: {
    current: string;
    result: string;
    failed: string;
    permission: string;
    noPermission: string;
    fired: string;
  };
  notification: { title: string; body: string };
  explanation: string[];
}

const ko: IPageText = {
  title: "알림 권한 요청 악용",
  summary:
    "Notification.requestPermission을 호출해 권한 요청 프롬프트가 뜨는지, 이후 피싱 알림에 악용될 수 있는지 확인합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    request: "Notification.requestPermission()",
    show: "알림 표시 시도",
    clearLog: "로그 초기화",
  },
  log: {
    current: "현재 상태: {value}",
    result: "결과: {value}",
    failed: "실패: {message}",
    permission: "Notification.permission = {value}",
    noPermission: "권한 없음 → 알림 표시 불가",
    fired: "알림을 표시했습니다",
  },
  notification: {
    title: "보안 알림",
    body: "(attacker.example에서 보낸 것처럼 꾸민 예시 알림입니다)",
  },
  explanation: [
    "최신 Chrome과 Firefox는 다른 origin의 iframe이 알림 권한을 요청하지 못하게 막습니다. 테스트할 때는 HTTPS 여부, 사용자 제스처 유무, 최상위 문서인지도 함께 기록하세요.",
    "정보가 바로 유출되는 것은 아니지만, <strong>알림 권한을 얻은 origin은 이후 피싱 알림을 보낼 수 있습니다</strong>. 지속적인 푸시에는 서비스 워커와 푸시 구독도 필요합니다.",
  ],
  defense: [
    "임의의 호스트를 여는 iframe에 강력한 브라우저 권한을 위임하지 마세요. 권한 API는 브라우저마다 차이가 크므로 실제 대상 브라우저에서 확인해야 합니다.",
    "알림 권한은 origin 단위로 저장됩니다. 사용자 콘텐츠를 서비스와 다른 origin에서 제공하면, 주입된 코드가 서비스 이름으로 권한을 요청하거나 이미 받은 권한을 쓸 수 없습니다.",
  ],
};

const en: IPageText = {
  title: "Notification permission abuse",
  summary:
    "Call Notification.requestPermission to see whether the permission prompt appears and whether the permission could later be used for phishing notifications.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    request: "Notification.requestPermission()",
    show: "Try showing a notification",
    clearLog: "Clear log",
  },
  log: {
    current: "current state: {value}",
    result: "result: {value}",
    failed: "failed: {message}",
    permission: "Notification.permission = {value}",
    noPermission: "no permission → cannot show",
    fired: "notification fired",
  },
  notification: {
    title: "Security notice",
    body: "(sample notification made to look like it came from attacker.example)",
  },
  explanation: [
    "Current Chrome and Firefox block notification permission requests from cross-origin iframes. When you test, also note whether the page is on HTTPS, whether there was a user gesture, and whether the request came from the top-level document.",
    "Nothing is exfiltrated right away, but <strong>an origin that holds notification permission can send phishing notifications later</strong>. Long-lived push also needs a service worker and a push subscription.",
  ],
  defense: [
    "Do not delegate powerful browser permissions to iframes that load arbitrary hosts. Permission APIs vary a lot between browsers, so verify the behavior in the browsers you support.",
    "Notification permission is stored per origin. If user content is served from a different origin than your service, injected code can neither request permission under your service's name nor use a permission already granted.",
  ],
};

const ja: IPageText = {
  title: "通知権限の悪用",
  summary:
    "Notification.requestPermission を呼び出し、許可を求めるプロンプトが出るか、後からフィッシング通知に悪用されないかを確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    request: "Notification.requestPermission()",
    show: "通知表示を試す",
    clearLog: "ログをクリア",
  },
  log: {
    current: "現在の状態: {value}",
    result: "結果: {value}",
    failed: "失敗: {message}",
    permission: "Notification.permission = {value}",
    noPermission: "権限なし → 通知表示不可",
    fired: "通知を表示しました",
  },
  notification: {
    title: "セキュリティ通知",
    body: "（attacker.example からの通知に見せかけたサンプルです）",
  },
  explanation: [
    "最近の Chrome と Firefox は、異なるオリジンの iframe からの通知権限の要求をブロックします。テストでは、HTTPS かどうか、ユーザー操作の有無、トップレベルのドキュメントかどうかも記録してください。",
    "すぐに情報が盗まれるわけではありませんが、<strong>通知を許可されたオリジンは、後からフィッシング通知を送れます</strong>。長期的なプッシュ通知には、Service Worker とプッシュの購読も必要です。",
  ],
  defense: [
    "任意のホストを開く iframe に、強力なブラウザ権限を委譲しないでください。権限 API はブラウザごとの差が大きいため、対象のブラウザで確認してください。",
    "通知の権限はオリジン単位で保存されます。ユーザーのコンテンツをサービスとは別のオリジンから提供すれば、注入されたコードがサービスの名前で権限を要求したり、すでに許可された権限を使ったりすることはできません。",
  ],
};

const zh: IPageText = {
  title: "滥用通知权限",
  summary:
    "调用 Notification.requestPermission，检查是否弹出权限提示，以及之后是否可能被用来发送钓鱼通知。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    request: "Notification.requestPermission()",
    show: "尝试显示通知",
    clearLog: "清空日志",
  },
  log: {
    current: "当前状态: {value}",
    result: "结果: {value}",
    failed: "失败: {message}",
    permission: "Notification.permission = {value}",
    noPermission: "无权限 → 无法显示通知",
    fired: "已显示通知",
  },
  notification: {
    title: "安全通知",
    body: "（这是伪装成 attacker.example 发送的示例通知）",
  },
  explanation: [
    "现代 Chrome 和 Firefox 会阻止跨源 iframe 请求通知权限。测试时请同时记录是否为 HTTPS、是否有用户手势以及是否为顶层文档。",
    "信息不会马上泄露，但<strong>获得通知权限的源之后可以发送钓鱼通知</strong>。长期推送还需要 Service Worker 和推送订阅。",
  ],
  defense: [
    "不要把敏感的浏览器权限交给会加载任意域名的 iframe。权限 API 在各浏览器中差异较大，请在目标浏览器里实测。",
    "通知权限按源保存。把用户内容放在与服务不同的源下提供，注入的代码就无法以服务的名义请求权限，也无法使用已经授予的权限。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
