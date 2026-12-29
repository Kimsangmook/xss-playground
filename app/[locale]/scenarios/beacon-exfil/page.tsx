"use client";

import { findScenario } from "@/lib/scenarios";
import { ScenarioHeader } from "@/app/ScenarioHeader";
import { EmbedSnippet } from "@/app/EmbedSnippet";
import { Log, useLog } from "@/app/Log";
import { I18N } from "./i18n";
import { fmt, usePageI18n } from "../usePageI18n";

const SAMPLE_ENDPOINT = "https://receiver.example.invalid/demo";
const SAMPLE_REFERRER = "https://host.example.invalid/example";
const SAMPLE_AGENT = "Sample Browser/1.0";

const BeaconExfilPage = () => {
  const scenario = findScenario("beacon-exfil")!;
  const { lines, push, clear } = useLog();
  const t = usePageI18n(I18N);

  const previewBeacon = () => {
    push(fmt(t.log.sendingBeacon, { endpoint: SAMPLE_ENDPOINT }));
    push(t.log.beaconResult);
  };

  const previewFetch = () => {
    push(fmt(t.log.sendingFetch, { endpoint: SAMPLE_ENDPOINT }));
    push(t.log.fetchStatus);
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="beacon-exfil" />

      <h2>{t.actionsHeading}</h2>
      <div className="kv">
        <div className="k">{t.text.referrerLabel}</div>
        <code>{SAMPLE_REFERRER}</code>
        <div className="k">{t.text.uaLabel}</div>
        <code>{SAMPLE_AGENT}</code>
      </div>
      <div className="actions">
        <button onClick={previewBeacon}>{t.buttons.beacon}</button>
        <button onClick={previewFetch}>{t.buttons.fetch}</button>
        <button
          onClick={() => push(fmt(t.log.clickCapture, { x: 240, y: 128 }))}
        >
          {t.buttons.sampleClick}
        </button>
        <button onClick={() => push(fmt(t.log.keyCapture, { key: "A" }))}>
          {t.buttons.sampleKey}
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

export default BeaconExfilPage;
