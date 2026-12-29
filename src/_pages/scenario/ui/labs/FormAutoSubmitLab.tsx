"use client";

import { useState } from "react";
import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Button, Log, useLog } from "@/shared/ui";

export const FormAutoSubmitLab = () => {
  const { lines, push, clear } = useLog();
  const [allowForms, setAllowForms] = useState(false);
  const t = SCENARIO_I18N["form-auto-submit"][useLocale()];

  const previewSubmit = (method: "GET" | "POST") => {
    push(formatMessage(t.log.request, { method }));
    push(allowForms ? t.log.allowed : t.log.blocked);
    if (allowForms && method === "GET") push(t.log.cookieNote);
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <label>
        <input
          type="checkbox"
          checked={allowForms}
          onChange={event => setAllowForms(event.target.checked)}
        />{" "}
        {t.text.allowForms}
      </label>
      <div className="actions">
        <Button onClick={() => previewSubmit("POST")}>{t.buttons.post}</Button>
        <Button onClick={() => previewSubmit("GET")}>{t.buttons.get}</Button>
        <Button onClick={clear}>{t.buttons.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
