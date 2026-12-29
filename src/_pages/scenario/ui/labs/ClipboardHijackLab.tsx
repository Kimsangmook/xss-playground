"use client";

import { findScenario, SCENARIO_I18N } from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

export const ClipboardHijackLab = () => {
  const scenario = findScenario("clipboard-hijack")!;
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["clipboard-hijack"][useLocale()];

  const previewCopy = () => {
    push(formatMessage(t.log.hijacked, { value: t.text.hijackValue }));
  };

  const previewWrite = () => {
    push(formatMessage(t.log.write, { value: t.text.writeValue }));
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="clipboard-hijack" />

      <h2>{t.actionsHeading}</h2>
      <div className="card">{t.text.victim}</div>
      <div className="actions">
        <button onClick={previewCopy}>{t.buttons.previewCopy}</button>
        <button onClick={previewWrite}>{t.buttons.writeText}</button>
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
