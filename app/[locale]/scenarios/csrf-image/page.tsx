"use client";

import { useState } from "react";
import { findScenario } from "@/lib/scenarios";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { Log, useLog } from "@/app/Log";
import { I18N } from "./i18n";
import { fmt, usePageI18n } from "../usePageI18n";

const CsrfImagePage = () => {
  const scenario = findScenario("csrf-image")!;
  const { lines, push, clear } = useLog();
  const [restrictImageSource, setRestrictImageSource] = useState(false);
  const t = usePageI18n(I18N);

  const previewImage = () => {
    const url = "https://images.example.invalid/demo";
    push(fmt(t.log.firing, { url }));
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

export default CsrfImagePage;
