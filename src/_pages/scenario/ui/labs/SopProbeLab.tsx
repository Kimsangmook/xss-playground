"use client";

import { findScenario, SCENARIO_I18N } from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

export const SopProbeLab = () => {
  const scenario = findScenario("sop-probe")!;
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
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="sop-probe" />

      <div className="callout">{t.text?.callout}</div>

      <h2>{t.actionsHeading}</h2>
      <div className="actions">
        <button onClick={probeParentDocument}>
          {t.buttons?.parentDocument}
        </button>
        <button onClick={probeParentLocation}>
          {t.buttons?.parentLocation}
        </button>
        <button onClick={probeParentLocationWrite}>
          {t.buttons?.parentLocationWrite}
        </button>
        <button onClick={probeParentCookies}>{t.buttons?.parentCookie}</button>
        <button onClick={probeLocalStorage}>{t.buttons?.localStorage}</button>
        <button onClick={probeFetchSameOrigin}>{t.buttons?.fetchSelf}</button>
        <button onClick={probeFetchParent}>{t.buttons?.fetchParent}</button>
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
