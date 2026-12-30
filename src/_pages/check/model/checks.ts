import { createTestCode, type TTestMode } from "@/entities/scenario";
import type { Locale } from "@/shared/config";

/** 서비스에 있을 만한 기능. 화면에 놓는 순서다. */
export const CHECK_IDS = [
  "post",
  "search",
  "link",
  "refill",
  "markdown",
  "upload",
  "initialData",
  "admin",
] as const;
export type TCheckId = (typeof CHECK_IDS)[number];

/** ran: 코드가 실행됨, notRun: 실행되지 않음. 고르지 않으면 아직 확인 전이다. */
export type TCheckResult = "ran" | "notRun";
export type TCheckResults = Partial<Record<TCheckId, TCheckResult>>;

/** 많은 서비스에 있는 기능을 먼저 골라 둔다. */
export const DEFAULT_CHECKS: TCheckId[] = ["post", "search", "link"];

/** 기능마다 입력이 출력되는 자리에 맞는 시나리오 */
export const CHECK_SCENARIO: Record<TCheckId, string> = {
  post: "event-handler-attribute",
  search: "dom-innerhtml-sink",
  link: "javascript-url",
  refill: "profile-rendering-xss",
  markdown: "markdown-link-xss",
  upload: "file-upload-preview-xss",
  initialData: "js-context-breakout",
  admin: "blind-xss-workflow",
};

export interface ICheckCode {
  mode: TTestMode;
  code: string;
}

/**
 * 기능에 넣을 코드. 저장되는 자리에서 다른 사람까지 이동하지 않도록 링크만 남기는
 * 코드를 먼저 고른다.
 */
export const createCheckCode = (
  id: TCheckId,
  origin: string,
  locale: Locale
): ICheckCode | null => {
  const testCode = createTestCode(CHECK_SCENARIO[id], origin, locale);
  if (!testCode) return null;
  const { variants } = testCode;
  // 초기 데이터는 body보다 먼저 실행되기도 해서 링크를 남길 곳이 없다.
  const observed =
    id !== "initialData" && variants.find(({ mode }) => mode === "observe");
  const { mode, code } = observed || variants[0];
  if (id !== "link") return { mode, code };

  // 링크 입력칸에는 태그가 아니라 주소만 넣는다.
  const href = /href="([^"]+)"/.exec(code)?.[1];
  return href ? { mode, code: href } : null;
};
