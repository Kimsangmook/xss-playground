import type { Locale } from "@/shared/config";

export type WindowId = "attacker" | "database" | "server" | "client";
export type RenderContext = "div" | "input" | "textarea" | "script";
export type FilterMode = "none" | "escapeHtml" | "stripScript" | "stripParens";
export type LocalizedText = Record<Locale, string>;
export interface ISimWindow {
  id: WindowId;
  title: string;
  caption: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rank: string;
}

export interface IFlowToggles {
  dbSave: boolean;
  serverRender: boolean;
  unsafeSink: boolean;
}

export interface IFlowEdge {
  from: WindowId;
  to: WindowId;
  label: string;
}

export interface IPayloadPreset {
  label: LocalizedText;
  id: string;
  payload: string;
  toggles: IFlowToggles;
  context: RenderContext;
  filter: FilterMode;
  result: LocalizedText | null;
}

export interface IScenarioPreset {
  label: LocalizedText;
  toggles: IFlowToggles;
}

export interface IPoint {
  x: number;
  y: number;
}

export interface ISimText {
  title: string;
  subtitle: string;
  guide: string;
  resultRule: string;
  reset: string;
  submit: string;
  back: string;
  openSidebar: string;
  closeSidebar: string;
  payloadDeck: string;
  renderComposer: string;
  flowPresets: string;
  toggles: string;
  renderContext: string;
  filterMode: string;
  filterHint: string;
  modeledOutput: string;
  observedOutput: string;
  customResult: string;
  allowNavigation: string;
  navigationFrom: string;
  navigationTo: string;
  navigationAllowed: string;
  navigationBlocked: string;
  flowProgress: string;
  lastEvent: string;
  idle: string;
  safeRender: string;
  close: string;
  attackInput: string;
  database: string;
  serverRender: string;
  frontClient: string;
  rawPayload: string;
  storedRecord: string;
  serverOutput: string;
  clientDocument: string;
  commentPreview: string;
  emptyDb: string;
  activePath: string;
}
