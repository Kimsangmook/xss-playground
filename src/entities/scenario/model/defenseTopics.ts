/**
 * 방어 방법 화면(`/{locale}/defense`)의 구역. 값이 그 화면의 앵커 id다.
 * 시나리오 상세는 자기 구역으로 보내고, 방어 방법 화면은 구역마다 다시 확인할 시나리오를 잇는다.
 */
export const DEFENSE_TOPICS = [
  "principles",
  "html-text",
  "attribute",
  "url",
  "script-block",
  "dom",
  "css",
  "sanitize",
  "isolation",
  "message",
  "extra",
] as const;

export type TDefenseTopic = (typeof DEFENSE_TOPICS)[number];

/** 시나리오마다 구역 하나. 빠진 시나리오는 `tests/content.test.ts`가 알려 준다. */
const TOPIC_BY_SLUG: Record<string, TDefenseTopic> = {
  "script-tag-injection": "html-text",
  "event-handler-attribute": "attribute",
  "profile-rendering-xss": "attribute",
  "javascript-url": "url",
  "encoded-protocol-bypass": "url",
  "js-context-breakout": "script-block",
  "dom-innerhtml-sink": "dom",
  "css-context-injection": "css",
  "svg-onload": "sanitize",
  "markdown-link-xss": "sanitize",
  "blind-xss-workflow": "sanitize",
  "delayed-attack": "principles",
  "data-url-wrapper": "isolation",
  "file-upload-preview-xss": "isolation",
  "top-redirect": "isolation",
  "phishing-form": "isolation",
  "auto-download": "isolation",
  "popup-spam": "isolation",
  "autoplay-media": "isolation",
  "notification-permission": "isolation",
  "clipboard-hijack": "isolation",
  "fullscreen-overlay": "isolation",
  "history-pollution": "isolation",
  "form-auto-submit": "isolation",
  "chained-attack": "isolation",
  "beacon-exfil": "isolation",
  "sop-probe": "isolation",
  "post-message": "message",
  "parent-message-listener-probe": "message",
  "token-exfil": "message",
  "csrf-image": "extra",
};

export const getDefenseTopic = (slug: string): TDefenseTopic | undefined =>
  TOPIC_BY_SLUG[slug];

/** 그 구역의 방어를 다시 확인할 시나리오. 순서는 위 표를 따른다. */
export const getDefenseScenarios = (topic: TDefenseTopic): string[] =>
  Object.keys(TOPIC_BY_SLUG).filter(slug => TOPIC_BY_SLUG[slug] === topic);
