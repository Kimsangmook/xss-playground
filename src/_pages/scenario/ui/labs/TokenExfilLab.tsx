"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Button, Log, useLog } from "@/shared/ui";

export const TokenExfilLab = () => {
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
      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <Button onClick={runAll}>{t.buttons?.runAll}</Button>
        <Button onClick={previewReferrer}>{t.buttons?.referrer}</Button>
        <Button onClick={previewAncestors}>{t.buttons?.ancestorOrigins}</Button>
        <Button onClick={previewStorage}>{t.buttons?.myStorage}</Button>
        <Button onClick={previewParentStorage}>
          {t.buttons?.parentStorage}
        </Button>
        <Button onClick={previewMessage}>{t.buttons?.askParent}</Button>
        <Button onClick={previewHook}>{t.buttons?.hookXhr}</Button>
        <Button onClick={previewFetch}>{t.buttons?.ownFetch}</Button>
        <Button onClick={clear}>{t.buttons?.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
