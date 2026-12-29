/**
 * "놓치기 쉬운 공격면"의 항목마다 이어 줄 시나리오.
 * 순서는 i18n의 surfaces.items와 같다.
 */
export const SURFACE_SCENARIOS: string[][] = [
  ["script-tag-injection", "event-handler-attribute", "svg-onload"],
  ["javascript-url", "encoded-protocol-bypass", "data-url-wrapper"],
  ["dom-innerhtml-sink", "post-message"],
  ["markdown-link-xss", "profile-rendering-xss"],
  ["top-redirect", "phishing-form", "sop-probe"],
  ["file-upload-preview-xss", "blind-xss-workflow", "delayed-attack"],
];
