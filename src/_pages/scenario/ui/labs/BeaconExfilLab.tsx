"use client";

import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Button, Log, useLog } from "@/shared/ui";

const SAMPLE_ENDPOINT = "https://receiver.example.invalid/demo";
const SAMPLE_REFERRER = "https://host.example.invalid/example";
const SAMPLE_AGENT = "Sample Browser/1.0";

export const BeaconExfilLab = () => {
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
      <h2>{t.actionsHeading}</h2>
      <div className="kv">
        <div className="k">{t.text.referrerLabel}</div>
        <code>{SAMPLE_REFERRER}</code>
        <div className="k">{t.text.uaLabel}</div>
        <code>{SAMPLE_AGENT}</code>
      </div>
      <div className="actions">
        <Button onClick={previewBeacon}>{t.buttons.beacon}</Button>
        <Button onClick={previewFetch}>{t.buttons.fetch}</Button>
        <Button
          onClick={() =>
            push(formatMessage(t.log.clickCapture, { x: 240, y: 128 }))
          }
        >
          {t.buttons.sampleClick}
        </Button>
        <Button
          onClick={() => push(formatMessage(t.log.keyCapture, { key: "A" }))}
        >
          {t.buttons.sampleKey}
        </Button>
        <Button onClick={clear}>{t.buttons.clearLog}</Button>
      </div>
      <Log lines={lines} />
    </>
  );
};
