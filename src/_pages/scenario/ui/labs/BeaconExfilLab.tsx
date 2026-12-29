"use client";

import { findScenario, SCENARIO_I18N } from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

const SAMPLE_ENDPOINT = "https://receiver.example.invalid/demo";
const SAMPLE_REFERRER = "https://host.example.invalid/example";
const SAMPLE_AGENT = "Sample Browser/1.0";

export const BeaconExfilLab = () => {
  const scenario = findScenario("beacon-exfil")!;
  const { lines, push, clear } = useLog();
  const t = SCENARIO_I18N["beacon-exfil"][useLocale()];

  const previewBeacon = () => {
    push(formatMessage(t.log.sendingBeacon, { endpoint: SAMPLE_ENDPOINT }));
    push(t.log.beaconResult);
  };

  const previewFetch = () => {
    push(formatMessage(t.log.sendingFetch, { endpoint: SAMPLE_ENDPOINT }));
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
          onClick={() =>
            push(formatMessage(t.log.clickCapture, { x: 240, y: 128 }))
          }
        >
          {t.buttons.sampleClick}
        </button>
        <button
          onClick={() => push(formatMessage(t.log.keyCapture, { key: "A" }))}
        >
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
