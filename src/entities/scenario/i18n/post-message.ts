import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "postMessage 스푸핑",
  summary:
    "parent.postMessage로 부모 페이지에 위조 메시지를 보내 origin 검증이 빠졌는지 확인합니다.",
  actionLabels: {
    presetString: "단순 문자열",
    presetAuth: "인증 형식 객체",
    presetRouter: "라우터 형식 객체",
    presetResize: "크기 조절 형식 객체",
    presetScript: "스크립트 모양 문자열",
    clearLog: "로그 초기화",
  },
  logMessages: {
    sending: 'parent.postMessage({data}, "{target}")',
    sent: "전송 완료",
    sendFailed: "전송 실패: {message}",
  },
  text: {
    targetOriginLabel: "받을 origin",
    targetPlaceholder: '"*" 또는 정확한 origin',
  },
  explanation: [
    "postMessage는 원래 다른 origin과 통신하려고 만든 API입니다. SOP가 막아 주지 않으므로 받는 쪽에서 <strong>event.origin을 검증</strong>해야 합니다.",
    "부모 페이지가 결제 위젯, iframe-resizer, YouTube IFrame API용 메시지 리스너를 쓰고 있다면, 그 형식을 흉내 낸 메시지로 공격할 수 있습니다.",
    '<code>event.origin</code>과 메시지의 type, 구조를 검증해 막습니다. sandbox로 postMessage까지 막으려면 <code>sandbox=""</code>이어야 합니다.',
  ],
};

const en: IScenarioPageI18n = {
  title: "postMessage spoofing",
  summary:
    "Send forged messages to the parent page and check whether origin validation is missing.",
  actionLabels: {
    presetString: "plain string",
    presetAuth: "auth-style object",
    presetRouter: "router-style object",
    presetResize: "iframe-resize style object",
    presetScript: "script string (eval-trap probe)",
    clearLog: "Clear log",
  },
  logMessages: {
    sending: 'parent.postMessage({data}, "{target}")',
    sent: "sent",
    sendFailed: "send failed: {message}",
  },
  text: {
    targetOriginLabel: "target origin",
    targetPlaceholder: '"*" or a specific origin',
  },
  explanation: [
    "postMessage is the intended cross-origin channel. SOP does not block it, so the parent must validate <strong>event.origin</strong>.",
    "If the parent uses message listeners for a payment widget, iframe-resizer, the YouTube IFrame API, and similar integrations, mimicking that format becomes an attack surface.",
    'Defense is <code>event.origin</code> validation plus message type/schema validation. In sandbox, only <code>sandbox=""</code> blocks postMessage itself.',
  ],
};

const ja: IScenarioPageI18n = {
  title: "postMessage のなりすまし",
  summary:
    "parent.postMessage で親ページへ偽メッセージを送り、オリジン検証漏れを確認します。",
  actionLabels: {
    presetString: "単純な文字列",
    presetAuth: "認証形式のオブジェクト",
    presetRouter: "ルーター形式のオブジェクト",
    presetResize: "サイズ変更形式のオブジェクト",
    presetScript: "スクリプトに見える文字列",
    clearLog: "ログをクリア",
  },
  logMessages: {
    sending: 'parent.postMessage({data}, "{target}")',
    sent: "送信しました",
    sendFailed: "送信失敗: {message}",
  },
  text: {
    targetOriginLabel: "送信先オリジン",
    targetPlaceholder: '"*" または正確なオリジン',
  },
  explanation: [
    "postMessage は異なるオリジンと通信するための API です。SOP では止まらないため、受信側で <strong>event.origin を検証</strong>する必要があります。",
    "親ページが決済ウィジェット、iframe-resizer、YouTube IFrame API などのメッセージリスナーを使っていると、その形式をまねたメッセージで攻撃できます。",
    '<code>event.origin</code> と、メッセージの type や構造を検証して防ぎます。sandbox で postMessage まで止めるには <code>sandbox=""</code> にする必要があります。',
  ],
};

const zh: IScenarioPageI18n = {
  title: "伪造 postMessage",
  summary:
    "通过 parent.postMessage 向父页面发送伪造消息，检查是否遗漏来源校验。",
  actionLabels: {
    presetString: "普通字符串",
    presetAuth: "认证格式的对象",
    presetRouter: "路由格式的对象",
    presetResize: "尺寸调整格式的对象",
    presetScript: "类似脚本的字符串",
    clearLog: "清空日志",
  },
  logMessages: {
    sending: 'parent.postMessage({data}, "{target}")',
    sent: "已发送",
    sendFailed: "发送失败: {message}",
  },
  text: {
    targetOriginLabel: "目标源",
    targetPlaceholder: '"*" 或准确的源',
  },
  explanation: [
    "postMessage 本来就是用于跨源通信的 API。SOP 不会阻止它，因此接收方必须<strong>校验 event.origin</strong>。",
    "如果父页面使用支付组件、iframe-resizer 或 YouTube IFrame API 的消息监听器，攻击者可以发送模仿其格式的消息。",
    '应校验 <code>event.origin</code> 以及消息的 type 和结构。要用 sandbox 阻止 postMessage，必须设为 <code>sandbox=""</code>。',
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
