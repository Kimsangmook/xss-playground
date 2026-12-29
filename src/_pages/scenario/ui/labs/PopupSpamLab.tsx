"use client";

import { buildRedirectTarget, SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";

export const PopupSpamLab = () => {
  const locale = useLocale();
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["popup-spam"][locale];

  const openSelf = () => {
    push(t.log.trySelf);
    const w = window.open(location.href, "_blank");
    push(w ? t.log.returnWindow : t.log.returnBlocked);
  };

  const openExternal = () => {
    push(t.log.tryExternal);
    const w = window.open(
      buildRedirectTarget(window.location.origin, locale, "popup-spam", {
        surface: "popup",
      }),
      "_blank"
    );
    push(w ? t.log.returnWindow : t.log.returnBlocked);
    if (w) {
      push(t.log.openerLinked);
    }
  };

  const tryFlood = () => {
    push(t.log.floodIntro);
    for (let i = 0; i < 3; i++) {
      const w = window.open("about:blank", "_blank");
      push(
        formatMessage(t.log.floodItem, {
          n: i + 1,
          result: w ? t.log.returnWindow : t.log.returnBlocked,
        })
      );
    }
  };

  const tryOpenerTakeover = () => {
    push(t.log.tabnab1);
    push(t.log.tabnab2);
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <button className="danger" onClick={openSelf}>
          {t.buttons.self}
        </button>
        <button className="danger" onClick={openExternal}>
          {t.buttons.external}
        </button>
        <button className="danger" onClick={tryFlood}>
          {t.buttons.flood}
        </button>
        <button onClick={tryOpenerTakeover}>{t.buttons.tabnab}</button>
        <button onClick={clear}>{t.buttons.clearLog}</button>
      </div>
      <Log lines={lines} />
    </>
  );
};
