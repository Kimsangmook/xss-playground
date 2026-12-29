import { findScenario } from "../model/scenarios";

/** 예전에 복사해 간 코드가 보내는 이름 */
const LEGACY_SOURCES: Record<string, string> = {
  "blind-xss": "blind-xss-workflow",
  "blind-xss-image": "blind-xss-workflow",
};

type TQueryValue = string | string[] | null | undefined;

/** 목록에 있는 시나리오 이름만 받고 나머지는 버린다. */
export const getRedirectedContext = (
  from: TQueryValue,
  surface: TQueryValue
) => {
  if (typeof from !== "string") return {};
  const slug = Object.hasOwn(LEGACY_SOURCES, from)
    ? LEGACY_SOURCES[from]
    : from;
  if (!findScenario(slug)) return {};

  const isKnownSurface =
    (from === "popup-spam" && surface === "popup") ||
    (from === "blind-xss" && surface === "admin-log");
  return {
    source: from,
    scenario: slug,
    surface: isKnownSurface ? (surface as string) : undefined,
  };
};
