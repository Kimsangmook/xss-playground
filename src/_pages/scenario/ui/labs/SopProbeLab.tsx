"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Button, Callout, Log, useLog } from "@/shared/ui";

export const SopProbeLab = () => {
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["sop-probe"][useLocale()];

  const probeParentDocument = () => {
    push(t.log?.tryDocument ?? "");
    try {
      // Intentional SOP violation probe; cross-origin cases should throw.
      const html = window.parent.document.documentElement.outerHTML;
      push(formatMessage(t.log?.documentSuccess, { html: html.slice(0, 80) }));
    } catch (e) {
      push(formatMessage(t.log?.sopBlocked, { message: (e as Error).message }));
    }
  };

  const probeParentLocation = () => {
    push(t.log?.tryLocation ?? "");
    try {
      const href = window.parent.location.href;
      push(formatMessage(t.log?.locationSuccess, { href }));
    } catch (e) {
      push(formatMessage(t.log?.sopBlocked, { message: (e as Error).message }));
    }
  };

  const probeParentLocationWrite = () => {
    push(t.log?.tryLocationWrite ?? "");
    push(t.log?.locationWriteNote ?? "");
  };

  const probeParentCookies = () => {
    push(t.log?.tryCookie ?? "");
  };

  const probeLocalStorage = () => {
    push(t.log?.tryOwnStorage ?? "");
    try {
      localStorage.setItem("attacker-probe", "ok");
      const v = localStorage.getItem("attacker-probe");
      localStorage.removeItem("attacker-probe");
      push(formatMessage(t.log?.ownStorage, { value: v ?? "" }));
    } catch (e) {
      push(formatMessage(t.log?.failed, { message: (e as Error).message }));
    }
    push(t.log?.storageNote ?? "");
  };

  const probeFetchSameOrigin = () => {
    push(t.log?.tryFetchSelf ?? "");
    fetch("/")
      .then(r => push(formatMessage(t.log?.fetchStatus, { status: r.status })))
      .catch(e => push(formatMessage(t.log?.failed, { message: e.message })));
  };

  const probeFetchParent = () => {
    push(t.log?.tryFetchParent ?? "");
    push(t.log?.fetchParentNote ?? "");
  };

  return (
    <>
      <Callout>{t.text?.callout}</Callout>

      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <Button onClick={probeParentDocument}>
          {t.buttons?.parentDocument}
        </Button>
        <Button onClick={probeParentLocation}>
          {t.buttons?.parentLocation}
        </Button>
        <Button onClick={probeParentLocationWrite}>
          {t.buttons?.parentLocationWrite}
        </Button>
        <Button onClick={probeParentCookies}>{t.buttons?.parentCookie}</Button>
        <Button onClick={probeLocalStorage}>{t.buttons?.localStorage}</Button>
        <Button onClick={probeFetchSameOrigin}>{t.buttons?.fetchSelf}</Button>
        <Button onClick={probeFetchParent}>{t.buttons?.fetchParent}</Button>
        <Button onClick={clear}>{t.buttons?.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
