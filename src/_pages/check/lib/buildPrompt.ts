import { type Locale, SITE_URL } from "@/shared/config";
import { CHECK_IDS, CHECK_SCENARIO, type TCheckId } from "../model/checks";
import type { TCheckResults } from "../model/checks";
import { I18N } from "../i18n";

/** 확인한 결과를 AI 코딩 도구에 넘길 요청으로 적는다. */
export const buildPrompt = (
  locale: Locale,
  selected: TCheckId[],
  results: TCheckResults
) => {
  const { features, prompt } = I18N[locale];
  const pick = (result: TCheckResults[TCheckId]) =>
    CHECK_IDS.filter(id => selected.includes(id) && results[id] === result);
  const list = (title: string, lines: string[]) =>
    lines.length > 0 ? [[title, ...lines.map(line => `- ${line}`)]] : [];

  const ran = pick("ran");
  return [
    [prompt.lead],
    ...list(
      prompt.ran,
      ran.map(
        id =>
          `${features[id].name}: ${SITE_URL}/${locale}/scenarios/${CHECK_SCENARIO[id]}#defense`
      )
    ),
    ...list(
      prompt.notRun,
      pick("notRun").map(id => features[id].name)
    ),
    ...list(
      prompt.untested,
      pick(undefined).map(id => features[id].name)
    ),
    [ran.length > 0 ? prompt.fix : prompt.search],
  ]
    .map(block => block.join("\n"))
    .join("\n\n");
};
