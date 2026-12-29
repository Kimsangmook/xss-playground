"use client";

import { findScenario } from "@/lib/scenarios";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { Log, useLog } from "@/app/Log";
import { I18N } from "./i18n";
import { fmt, usePageI18n } from "../usePageI18n";

const HistoryPollutionPage = () => {
  const scenario = findScenario("history-pollution")!;
  const { lines, push, clear } = useLog();
  const t = usePageI18n(I18N);

  const previewEntries = (count: number) => {
    push(fmt(t.log.polluting, { count }));
    push(t.log.done);
  };

  const previewBackBlock = () => {
    push(t.log.intercepted);
    push(t.log.trapNote);
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="history-pollution" />

      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <button onClick={() => previewEntries(10)}>
          {t.buttons.pollute10}
        </button>
        <button onClick={() => previewEntries(100)}>
          {t.buttons.pollute100}
        </button>
        <button onClick={previewBackBlock}>{t.buttons.trap}</button>
        <button onClick={clear}>{t.buttons.clearLog}</button>
      </div>
      <Log lines={lines} />

      <h2>{t.explanationHeading}</h2>
      <ul>
        {(t.explanation ?? []).map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>
    </>
  );
};

export default HistoryPollutionPage;
