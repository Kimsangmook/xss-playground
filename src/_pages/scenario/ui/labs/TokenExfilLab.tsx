"use client";

import { findScenario, SCENARIO_I18N } from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

export const TokenExfilLab = () => {
  const scenario = findScenario("token-exfil")!;
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["token-exfil"][useLocale()];

  const previewReferrer = () => {
    const host = new URL("https://host.example.invalid/demo");
    push(formatMessage(t.log?.referrer, { value: host.href }));
    push(
      formatMessage(t.log?.parentOrigin, {
        origin: host.origin,
        pathname: host.pathname,
      })
    );
  };

  const previewAncestors = () => {
    push(
      formatMessage(t.log?.ancestor, {
        value: '["https://host.example.invalid"]',
      })
    );
  };

  const previewStorage = () => {
    push(t.log?.ownStorage ?? "");
    push(formatMessage(t.log?.localKeys, { value: '["demo-preference"]' }));
    push(formatMessage(t.log?.sessionKeys, { value: '["demo-view"]' }));
    push(t.log?.storageNote ?? "");
  };

  const previewMessage = () => {
    push(t.log?.askParent ?? "");
    push(t.log?.sent ?? "");
  };

  const previewHook = () => {
    push(t.log?.hookInstall ?? "");
    push(t.log?.hookDone ?? "");
  };

  const previewParentStorage = () => {
    push(t.log?.tryParentStorage ?? "");
    push(formatMessage(t.log?.sopBlocked, { message: "SecurityError" }));
  };

  const previewFetch = () => {
    push(t.log?.ownFetch ?? "");
    push(formatMessage(t.log?.status, { status: 200 }));
  };

  const runAll = () => {
    push(t.log?.runAll ?? "");
    previewReferrer();
    previewAncestors();
    previewStorage();
    previewMessage();
    previewParentStorage();
    previewHook();
    previewFetch();
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="token-exfil" />

      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <button onClick={runAll}>{t.buttons?.runAll}</button>
        <button onClick={previewReferrer}>{t.buttons?.referrer}</button>
        <button onClick={previewAncestors}>{t.buttons?.ancestorOrigins}</button>
        <button onClick={previewStorage}>{t.buttons?.myStorage}</button>
        <button onClick={previewParentStorage}>
          {t.buttons?.parentStorage}
        </button>
        <button onClick={previewMessage}>{t.buttons?.askParent}</button>
        <button onClick={previewHook}>{t.buttons?.hookXhr}</button>
        <button onClick={previewFetch}>{t.buttons?.ownFetch}</button>
        <button onClick={clear}>{t.buttons?.clearLog}</button>
      </div>
      <Log lines={lines} />

      <h2>{t.explanationHeading}</h2>
      <ul>
        {t.explanation?.map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>
    </>
  );
};
