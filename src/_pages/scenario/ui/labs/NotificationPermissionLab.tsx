"use client";

import { findScenario, SCENARIO_I18N } from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

export const NotificationPermissionLab = () => {
  const scenario = findScenario("notification-permission")!;
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["notification-permission"][useLocale()];

  const tryRequest = async () => {
    push(formatMessage(t.log.current, { value: Notification.permission }));
    try {
      const result = await Notification.requestPermission();
      push(formatMessage(t.log.result, { value: result }));
    } catch (e) {
      push(formatMessage(t.log.failed, { message: (e as Error).message }));
    }
  };

  const tryShow = () => {
    push(formatMessage(t.log.permission, { value: Notification.permission }));
    if (Notification.permission !== "granted") {
      push(t.log.noPermission);
      return;
    }
    new Notification(t.notification.title, {
      body: t.notification.body,
      icon: "/favicon.ico",
    });
    push(t.log.fired);
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="notification-permission" />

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

      <h2>{t.explanationHeading}</h2>
      <ul>
        {(t.explanation ?? []).map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>
    </>
  );
};
