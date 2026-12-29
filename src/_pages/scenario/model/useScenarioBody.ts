"use client";

import { getScenarioI18n } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { getDictionary, useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";

/** "{key}" placeholder 를 vars[key] 로 치환 */
export const fmt = (
  template: string | undefined,
  vars: Record<string, string | number | boolean | undefined> = {}
): string => {
  if (!template) return "";
  return template.replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] === undefined ? `{${k}}` : String(vars[k])
  );
};

interface IUseScenarioBody {
  locale: Locale;
  dict: ReturnType<typeof getDictionary>;
  scenarioPage: ReturnType<typeof getDictionary>["scenarioPage"];
  actions: (key: string) => string;
  log: (
    key: string,
    vars?: Record<string, string | number | boolean>
  ) => string;
  text: (key: string) => string;
  explanation: string[];
}

export const useScenarioBody = (slug: string): IUseScenarioBody => {
  const locale = useLocale();
  const dict = getDictionary(locale);
  const body = getScenarioI18n(locale, slug);

  return {
    locale,
    dict,
    scenarioPage: dict.scenarioPage,
    actions: key => body?.actionLabels?.[key] ?? key,
    log: (key, vars = {}) => formatMessage(body?.logMessages?.[key], vars),
    text: key => body?.text?.[key] ?? "",
    explanation: body?.explanation ?? [],
  };
};
