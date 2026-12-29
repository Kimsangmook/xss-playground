"use client";

import { findScenario } from "@/lib/scenarios";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { Log, useLog } from "@/app/Log";
import { I18N } from "./i18n";
import { fmt, usePageI18n } from "../usePageI18n";

const ClipboardHijackPage = () => {
  const scenario = findScenario("clipboard-hijack")!;
  const { lines, push, clear } = useLog();
  const t = usePageI18n(I18N);

  const previewCopy = () => {
    push(fmt(t.log.hijacked, { value: t.text.hijackValue }));
  };

  const previewWrite = () => {
    push(fmt(t.log.write, { value: t.text.writeValue }));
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

export default ClipboardHijackPage;
