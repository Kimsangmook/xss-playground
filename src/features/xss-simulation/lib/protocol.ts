import type {
  IPageFacts,
  ISimEvent,
  TEventKind,
  TFrameMessage,
  TVerdict,
} from "../model/types";
import { MAX_DETAIL, MAX_EVENTS } from "./harness";

const EVENT_KINDS: readonly TEventKind[] = [
  "exec",
  "dialog",
  "read",
  "tamper",
  "request",
  "navigate",
  "csp",
  "popup",
  "message",
  "error",
  "console",
];

/** 실행됐다고 볼 수 있는 일. 코드가 돌아야만 일어난다. */
const RAN: readonly TEventKind[] = [
  "exec",
  "dialog",
  "read",
  "tamper",
  "popup",
  "console",
];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

/**
 * iframe이 보낸 값을 읽는다. 입력한 코드가 같은 통로로 아무 값이나 보낼 수 있으므로
 * 정해진 종류와 글자만 받고, 받은 글자는 화면에 텍스트로만 쓴다.
 */
export const parseFrameMessage = (
  data: unknown,
  key: string
): TFrameMessage | null => {
  if (!isRecord(data) || data.sim !== key) return null;
  const { kind } = data;
  if (kind === "loaded" || kind === "pong") return { type: kind };
  if (kind === "facts") {
    return {
      type: "facts",
      asText: data.asText === true,
      armed: data.armed === true,
    };
  }
  if (!EVENT_KINDS.includes(kind as TEventKind)) return null;
  return {
    type: "event",
    kind: kind as TEventKind,
    detail:
      typeof data.detail === "string" ? data.detail.slice(0, MAX_DETAIL) : "",
  };
};

/** 로그에 한 줄을 더한다. 같은 일이 이어지면 횟수만 올리고, 정한 수를 넘으면 버린다. */
export const appendEvent = (
  events: ISimEvent[],
  kind: TEventKind,
  detail: string
): ISimEvent[] => {
  const last = events[events.length - 1];
  if (last && last.kind === kind && last.detail === detail) {
    return [...events.slice(0, -1), { ...last, count: last.count + 1 }];
  }
  if (events.length >= MAX_EVENTS) return events;
  return [...events, { kind, detail, count: 1 }];
};

/** 관찰한 일과 DOM에서 읽은 사실로 결과를 정한다. */
export const deriveVerdict = (
  events: ISimEvent[],
  facts: IPageFacts | null
): TVerdict => {
  if (events.some(event => RAN.includes(event.kind))) return "executed";
  if (events.some(event => event.kind === "csp" || event.kind === "navigate"))
    return "blocked";
  if (!facts) return "running";
  if (facts.armed) return "armed";
  return facts.asText ? "text" : "inert";
};
