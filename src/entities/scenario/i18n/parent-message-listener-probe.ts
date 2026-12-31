import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "부모의 메시지 리스너 찾기",
  summary:
    "여러 형식의 메시지를 부모에게 보내고 응답이나 변화를 보며 리스너가 있는지 살펴봅니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    fireAll: "메시지 모두 보내기",
    clearLog: "로그 초기화",
  },
  text: {
    targetOriginLabel: "대상 origin",
    repliesHeading: "부모로부터 받은 응답",
    noReplies: "// 응답 없음",
  },
  log: {
    received: "메시지 받음: origin={origin} data={data}",
    sending: "보냄: {label}",
    sentAll: "메시지 {count}개를 보냈습니다",
  },
  explanation: [
    "부모 페이지의 메시지 리스너를 직접 읽을 수는 없지만, 여러 메시지를 보낸 뒤 응답이나 화면, URL의 변화를 관찰할 수 있습니다.",
    "리스너가 origin을 검증하지 않고 페이지 이동, 인증, 크기 조절, 닫기 같은 동작을 수행하면 iframe이 부모를 조작할 수 있습니다.",
  ],
  defense: [
    "허용한 origin만 받고, 메시지 구조를 검증하고, 예상하지 않은 메시지는 무시하세요. 민감한 동작은 사용자에게 한 번 더 확인받으세요.",
    "리스너는 미리 정한 type만 처리하고, 메시지에 담긴 URL로 바로 이동하거나 내용을 HTML로 출력하지 마세요. 이동이 필요하면 정해 둔 경로 목록에서 고릅니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Parent message listener fingerprinting",
  summary:
    "Send multiple postMessage payloads to the parent and observe responses or side effects.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    fireAll: "Fire all payloads",
    clearLog: "Clear log",
  },
  text: {
    targetOriginLabel: "target origin",
    repliesHeading: "Responses from parent",
    noReplies: "// no responses",
  },
  log: {
    received:
      "message received from parent/other frame: origin={origin} data={data}",
    sending: "fire: {label}",
    sentAll: "sent {count} payloads",
  },
  explanation: [
    "You cannot directly read the parent's message listeners, but you can send varied payloads and watch for replies, visual changes, or routing side effects.",
    "If a listener navigates, authenticates, resizes, or closes something without checking the origin, the iframe can drive the parent page.",
  ],
  defense: [
    "Accept messages only from allowlisted origins, validate the message shape, ignore anything unexpected, and ask the user to confirm sensitive actions.",
    "Handle only the message types you defined, and never navigate straight to a URL from a message or render its content as HTML. If navigation is needed, pick from a fixed list of routes.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "親のメッセージリスナーを探す",
  summary:
    "さまざまな形式のメッセージを親に送り、応答や変化からリスナーがあるかを調べます。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    fireAll: "すべてのメッセージを送信",
    clearLog: "ログをクリア",
  },
  text: {
    targetOriginLabel: "送信先オリジン",
    repliesHeading: "親から受け取った応答",
    noReplies: "// 応答なし",
  },
  log: {
    received: "メッセージを受信: origin={origin} data={data}",
    sending: "送信: {label}",
    sentAll: "メッセージを {count} 件送信しました",
  },
  explanation: [
    "親ページのメッセージリスナーを直接読むことはできませんが、複数のメッセージを送り、応答や画面、URL の変化を観察できます。",
    "リスナーがオリジンを検証せずに、遷移、認証、サイズ変更、クローズなどの処理を行うと、iframe が親を操作できます。",
  ],
  defense: [
    "許可したオリジンだけを受け付け、メッセージの構造を検証し、想定外のメッセージは無視してください。重要な操作はユーザーに確認を求めてください。",
    "リスナーはあらかじめ決めた type だけを処理し、メッセージに含まれる URL へそのまま遷移したり、内容を HTML として出力したりしないでください。遷移が必要なら、あらかじめ決めたルートの一覧から選びます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "查找父页面的消息监听器",
  summary: "向父页面发送多种格式的消息，通过响应或变化判断是否存在监听器。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    fireAll: "发送全部消息",
    clearLog: "清空日志",
  },
  text: {
    targetOriginLabel: "目标源",
    repliesHeading: "来自父页面的响应",
    noReplies: "// 无响应",
  },
  log: {
    received: "收到消息: origin={origin} data={data}",
    sending: "发送: {label}",
    sentAll: "已发送 {count} 条消息",
  },
  explanation: [
    "虽然不能直接读取父页面的消息监听器，但可以发送多种消息，观察响应以及页面和 URL 的变化。",
    "如果监听器不校验 origin 就执行跳转、认证、调整尺寸或关闭等操作，iframe 就能操控父页面。",
  ],
  defense: [
    "只接受白名单内的源，校验消息结构，忽略预期之外的消息。敏感操作要让用户二次确认。",
    "监听器只处理预先定义的 type，不要直接跳转到消息中的 URL，也不要把消息内容输出为 HTML。需要跳转时，从预设的路由列表中选择。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
