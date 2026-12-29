"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";

export const NotificationPermissionLab = () => {
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["notification-permission"][useLocale()];

  const tryRequest = async () => {
    if (!("Notification" in window)) return push(t.log.noPermission);
    push(formatMessage(t.log.current, { value: Notification.permission }));
    try {
      const result = await Notification.requestPermission();
      push(formatMessage(t.log.result, { value: result }));
    } catch (e) {
      push(formatMessage(t.log.failed, { message: (e as Error).message }));
    }
  };

  const tryShow = () => {
    if (!("Notification" in window)) return push(t.log.noPermission);
    push(formatMessage(t.log.permission, { value: Notification.permission }));
    if (Notification.permission !== "granted") {
      push(t.log.noPermission);
      return;
    }
    new Notification(t.notification.title, {
      body: t.notification.body,
      icon: "/icon.svg",
    });
    push(t.log.fired);
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <button className="danger" onClick={tryRequest}>
          {t.buttons.request}
        </button>
        <button className="danger" onClick={tryShow}>
          {t.buttons.show}
        </button>
        <button onClick={clear}>{t.buttons.clearLog}</button>
      </div>
      <Log lines={lines} />
    </>
  );
};
