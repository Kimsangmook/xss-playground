import type { TVerdict } from "../model/types";

/** 결과마다 모양이 다른 아이콘. 색을 못 보아도 구별된다. */
const SHAPES: Record<TVerdict, string> = {
  idle: "M6 4.5v7l5.5-3.5L6 4.5Z",
  running: "M3.5 8h.01M8 8h.01M12.5 8h.01",
  executed: "M8 2.5 14 13H2L8 2.5Zm0 4v3m0 2v.01",
  blocked: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12ZM3.8 3.8l8.4 8.4",
  armed: "M4 2.5v9l2.5-2.2 1.8 4 1.6-.8-1.8-3.9 3.4-.3L4 2.5Z",
  text: "m3 8.5 3.2 3.2L13 4.8",
  inert: "M3.5 8h9",
  hung: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12Zm0-9.5V8l2.2 1.6",
  stopped: "M4.5 4.5h7v7h-7z",
};

export const VerdictIcon = ({ verdict }: { verdict: TVerdict }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={verdict === "running" ? 2.4 : 1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={SHAPES[verdict]} />
  </svg>
);
