"use client";

import { useState } from "react";
import { findScenario } from "@/lib/scenarios";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { Log, useLog } from "@/app/Log";
import { I18N } from "./i18n";
import { fmt, usePageI18n } from "../usePageI18n";

const FormAutoSubmitPage = () => {
  const scenario = findScenario("form-auto-submit")!;
  const { lines, push, clear } = useLog();
  const [allowForms, setAllowForms] = useState(false);
  const t = usePageI18n(I18N);

  const previewSubmit = (method: "GET" | "POST") => {
    push(fmt(t.log.request, { method }));
    push(allowForms ? t.log.allowed : t.log.blocked);
    if (allowForms && method === "GET") push(t.log.cookieNote);
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="form-auto-submit" />

      <h2>{t.actionsHeading}</h2>
      <label>
        <input
          type="checkbox"
          style={{ width: "auto" }}
          checked={allowForms}
          onChange={event => setAllowForms(event.target.checked)}
        />{" "}
        {t.text.allowForms}
      </label>
      <div className="actions">
        <button onClick={() => previewSubmit("POST")}>{t.buttons.post}</button>
        <button onClick={() => previewSubmit("GET")}>{t.buttons.get}</button>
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

export default FormAutoSubmitPage;
