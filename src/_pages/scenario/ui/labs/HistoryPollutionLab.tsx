"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";

export const HistoryPollutionLab = () => {
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["history-pollution"][useLocale()];

  const previewEntries = (count: number) => {
    push(formatMessage(t.log.polluting, { count }));
    push(t.log.done);
  };

  const previewBackBlock = () => {
    push(t.log.intercepted);
    push(t.log.trapNote);
  };

  return (
    <>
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
    </>
  );
};
