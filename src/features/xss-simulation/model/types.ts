import type { Locale } from "@/shared/config";

/** 입력이 페이지에 닿는 경로 */
export type TFlow = "stored" | "reflected" | "dom" | "message";
/** 입력이 놓이는 자리 */
export type TContext = "html" | "attr" | "textarea" | "script" | "href";
export type TDefense = "none" | "escape" | "stripScript" | "csp";
export type TLocalized = Record<Locale, string>;

export interface ISimSettings {
  flow: TFlow;
  context: TContext;
  defense: TDefense;
}

export interface IPreset extends ISimSettings {
  id: string;
  label: TLocalized;
  payload: string;
}

/** 경로 띠에 놓는 단계 */
export type TStep =
  | "input"
  | "db"
  | "server"
  | "browser"
  | "query"
  | "hash"
  | "sender"
  | "script"
  | "dom";

/** 가짜 페이지에 적는 글자 */
export interface IPageText {
  signedIn: string;
  comments: string;
  nickname: string;
  bio: string;
  welcome: string;
  homepage: string;
  results: string;
  inbox: string;
}

export interface ISourceSegment {
  text: string;
  /** 입력이 들어간 부분 */
  mark?: boolean;
}

/** 한 번 실행할 페이지 */
export interface IPagePlan {
  /** 가짜 주소창에 적는 주소 */
  url: string;
  /** 화면에 보여 주는 소스. 실행하는 HTML의 본문과 같다. */
  source: ISourceSegment[];
  /** iframe에서 실행하는 문서 전체 */
  html: string;
  /** postMessage 경로에서 공격자 창이 보내는 값 */
  message: string | null;
}

/** iframe 안에서 실제로 일어난 일 */
export type TEventKind =
  | "exec"
  | "dialog"
  | "read"
  | "tamper"
  | "request"
  | "navigate"
  | "csp"
  | "popup"
  | "message"
  | "error"
  | "console";

export interface ISimEvent {
  kind: TEventKind;
  detail: string;
  /** 같은 일이 이어서 일어난 횟수 */
  count: number;
}

/** 실행이 끝난 뒤 DOM에서 읽은 사실 */
export interface IPageFacts {
  /** 입력이 글자 그대로 화면에 있다. */
  asText: boolean;
  /** 눌러야 실행되는 코드가 DOM에 있다. */
  armed: boolean;
}

export type TFrameMessage =
  | { type: "event"; kind: TEventKind; detail: string }
  | ({ type: "facts" } & IPageFacts)
  | { type: "loaded" }
  | { type: "pong" };

export type TVerdict =
  | "idle"
  | "running"
  | "executed"
  | "blocked"
  | "armed"
  | "text"
  | "inert"
  | "hung"
  | "stopped";

export interface ISimText {
  title: string;
  notice: string;
  run: string;
  stop: string;
  reset: string;
  revert: string;
  modified: string;
  examples: string;
  editor: string;
  settings: string;
  flow: string;
  context: string;
  defense: string;
  path: string;
  source: string;
  compare: string;
  paneCurrent: string;
  paneSafe: string;
  result: string;
  addressBar: string;
  frameTitle: string;
  log: string;
  logEmpty: string;
  alertTitle: string;
  alertClose: string;
  navigationBlocked: string;
  flows: Record<TFlow, string>;
  contexts: Record<TContext, string>;
  defenses: Record<TDefense, string>;
  defenseHints: Record<TDefense, string>;
  steps: Record<TStep, string>;
  verdicts: Record<TVerdict, string>;
  verdictDetails: Record<TVerdict, string>;
  events: Record<TEventKind, string>;
  page: IPageText;
}
