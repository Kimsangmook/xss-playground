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
    targetOriginLabel: "받을 origin",
    repliesHeading: "부모로부터 받은 응답",
    noReplies: "// 응답 없음",
  },
  log: {
    received: "메시지 받음: origin={origin} data={data}",
    sending: "보냄: {label}",
    sentAll: "메시지 {count}개를 보냈습니다",
  },
  explanation: [
    "부모 페이지의 메시지 리스너를 직접 읽을 수는 없지만, 여러 메시지를 보낸 뒤 응답이나 화면, 주소의 변화를 관찰할 수 있습니다.",
    "리스너가 origin을 검증하지 않고 이동, 인증, 크기 조절, 닫기 같은 동작을 하면 iframe이 부모를 조작할 수 있습니다.",
    "허용한 origin만 받고, 메시지 구조를 검증하고, 예상하지 않은 메시지는 무시하세요. 민감한 동작은 사용자에게 한 번 더 확인받으세요.",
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
    "If a listener performs routing, auth, resize, or close actions without origin checks, the iframe can influence parent behavior.",
    "Mitigate with an origin allowlist, message schema validation, ignoring unexpected messages, and user confirmation for sensitive actions.",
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
    "親ページのメッセージリスナーを直接読むことはできませんが、複数のメッセージを送り、応答や画面、アドレスの変化を観察できます。",
    "リスナーがオリジンを検証せずに、移動、認証、サイズ変更、閉じるなどの動作を行うと、iframe が親を操作できます。",
    "許可したオリジンだけを受け付け、メッセージの構造を検証し、想定外のメッセージは無視してください。重要な操作はユーザーに確認しましょう。",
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
    "虽然不能直接读取父页面的消息监听器，但可以发送多种消息，观察响应以及页面和地址的变化。",
    "如果监听器不校验来源就执行跳转、认证、调整尺寸或关闭等操作，iframe 就能操控父页面。",
    "只接受允许的来源，校验消息结构，并忽略意外的消息。敏感操作应再次向用户确认。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
