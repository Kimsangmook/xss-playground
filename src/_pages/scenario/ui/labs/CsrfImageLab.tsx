"use client";

import { useState } from "react";
import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Button, Log, useLog } from "@/shared/ui";

export const CsrfImageLab = () => {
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
      <h2>{t.actionsHeading}</h2>
      <label>
        <input
          type="checkbox"
          checked={restrictImageSource}
          onChange={event => setRestrictImageSource(event.target.checked)}
        />{" "}
        {t.text.restrictSource}
      </label>
      <div className="actions">
        <Button onClick={previewImage}>{t.buttons.fire}</Button>
        <Button onClick={clear}>{t.buttons.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
