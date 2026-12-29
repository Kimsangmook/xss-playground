"use client";

import { findScenario } from "@/lib/scenarios";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { Log, useLog } from "@/app/Log";
import { I18N } from "./i18n";
import { fmt, usePageI18n } from "../usePageI18n";

const TokenExfilPage = () => {
  const scenario = findScenario("token-exfil")!;
  const { lines, push, clear } = useLog();
  const t = usePageI18n(I18N);

  const previewReferrer = () => {
    const host = new URL("https://host.example.invalid/demo");
    push(fmt(t.log?.referrer, { value: host.href }));
    push(
      fmt(t.log?.parentOrigin, {
        origin: host.origin,
        pathname: host.pathname,
      })
    );
  };

  const previewAncestors = () => {
    push(fmt(t.log?.ancestor, { value: '["https://host.example.invalid"]' }));
  };

  const previewStorage = () => {
    push(t.log?.ownStorage ?? "");
    push(fmt(t.log?.localKeys, { value: '["demo-preference"]' }));
    push(fmt(t.log?.sessionKeys, { value: '["demo-view"]' }));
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
    push(fmt(t.log?.sopBlocked, { message: "SecurityError" }));
  };

  const previewFetch = () => {
    push(t.log?.ownFetch ?? "");
    push(fmt(t.log?.status, { status: 200 }));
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

export default TokenExfilPage;
