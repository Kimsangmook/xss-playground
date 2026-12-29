const scenarioBySource = new Map([
  ["top-redirect", "top-redirect"],
  ["popup-spam", "popup-spam"],
  ["delayed-attack", "delayed-attack"],
  ["chained-attack", "chained-attack"],
  ["blind-xss", "blind-xss-workflow"],
  ["blind-xss-image", "blind-xss-workflow"],
]);

export function getRedirectedContext(
  from: string | string[] | null | undefined,
  rawSurface: string | string[] | null | undefined
) {
  const source = typeof from === "string" ? from : "";
  const scenario = scenarioBySource.get(source);
  const surface =
    (source === "popup-spam" && rawSurface === "popup") ||
    (source === "blind-xss" && rawSurface === "admin-log")
      ? rawSurface
      : undefined;

  return { source: scenario ? source : undefined, scenario, surface };
}
