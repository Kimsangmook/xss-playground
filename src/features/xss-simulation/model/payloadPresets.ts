import type { IPayloadPreset } from "./types";

const chooseLabel = (ko: string, en: string, ja: string, zh: string) => ({
  ko,
  en,
  ja,
  zh,
});

export const NAVIGATION_PRESET_ID = "redirect";

export const PAYLOAD_PRESETS: IPayloadPreset[] = [
  {
    id: "markup",
    label: chooseLabel(
      "저장된 마크업",
      "Stored markup",
      "保存されたマークアップ",
      "存储的标记"
    ),
    payload: "<strong>Example comment</strong>",
    toggles: { dbSave: true, serverRender: true, unsafeSink: true },
    context: "div",
    filter: "none",
    result: chooseLabel(
      "HTML 삽입 지점에서는 입력이 페이지 마크업으로 해석될 수 있습니다.",
      "An HTML sink can interpret input as page markup.",
      "HTML 挿入先では入力がページのマークアップとして解釈されることがあります。",
      "HTML 插入点可能会将输入解释为页面标记。"
    ),
  },
  {
    id: NAVIGATION_PRESET_ID,
    label: chooseLabel("페이지 이동", "Navigation", "ページ遷移", "页面跳转"),
    payload: "Example navigation notice",
    toggles: { dbSave: false, serverRender: true, unsafeSink: true },
    context: "div",
    filter: "none",
    result: null,
  },
  {
    id: "message",
    label: chooseLabel(
      "창 간 메시지",
      "Cross-window message",
      "ウィンドウ間メッセージ",
      "跨窗口消息"
    ),
    payload: "Example message",
    toggles: { dbSave: false, serverRender: false, unsafeSink: true },
    context: "div",
    filter: "none",
    result: chooseLabel(
      "수신 창이 메시지를 받는 단계를 모의합니다. 수신 코드는 발신 origin과 메시지 구조를 확인해야 합니다.",
      "Models the receiver getting a message. The receiver should validate the sender origin and message shape.",
      "受信側がメッセージを受け取る段階をモデル化します。受信側は送信元オリジンとデータの構造を確認します。",
      "模拟接收窗口收到消息的步骤。接收方应验证发送方的来源和消息结构。"
    ),
  },
  {
    id: "text",
    label: chooseLabel(
      "텍스트로 표시",
      "Text rendering",
      "テキスト表示",
      "文本显示"
    ),
    payload: "<strong>Example comment</strong>",
    toggles: { dbSave: true, serverRender: true, unsafeSink: false },
    context: "div",
    filter: "none",
    result: null,
  },
];
