"use client";

import { useState } from "react";
import { findScenario, SCENARIO_I18N } from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

export const CsrfImageLab = () => {
  const scenario = findScenario("csrf-image")!;
  const { lines, push, clear } = useLog();
  const [restrictImageSource, setRestrictImageSource] = useState(false);
  const t = SCENARIO_I18N["csrf-image"][useLocale()];

  const previewImage = () => {
    const url = "https://images.example.invalid/demo";
    push(formatMessage(t.log.firing, { url }));
    push(restrictImageSource ? t.log.blocked : t.log.allowed);
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="csrf-image" />

      <h2>{t.actionsHeading}</h2>
      <label>
        <input
          type="checkbox"
          style={{ width: "auto" }}
          checked={restrictImageSource}
          onChange={event => setRestrictImageSource(event.target.checked)}
        />{" "}
        {t.text.restrictSource}
      </label>
      <div className="actions">
        <button onClick={previewImage}>{t.buttons.fire}</button>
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
