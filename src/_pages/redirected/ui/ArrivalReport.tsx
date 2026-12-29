"use client";

import { useEffect, useState } from "react";
import { type IArrival, parseArrivalHash } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { Callout, Card, Icon } from "@/shared/ui";
import { I18N } from "../i18n";
import styles from "./Redirected.module.css";

/** 동작이 막혔어도 코드 자체는 실행된 것이라 안전으로 표시하지 않는다. */
const TONE = { arrived: "warn", worked: "danger", blocked: "warn" } as const;

interface IReport extends IArrival {
  isVerified: boolean;
  isInFrame: boolean;
  time: string;
}

const readReport = (locale: Locale): IReport => {
  const arrival = parseArrivalHash(window.location.hash);
  const { place } = arrival;
  return {
    ...arrival,
    isVerified:
      place.kind === "site" &&
      document.referrer !== "" &&
      new URL(document.referrer).origin === place.origin,
    isInFrame: window.self !== window.top,
    time: new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(new Date()),
  };
};

interface Props {
  locale: Locale;
  scenarioTitle: string;
}

export const ArrivalReport = ({ locale, scenarioTitle }: Props) => {
  const t = I18N[locale];
  const [report, setReport] = useState<IReport | null>(null);

  // 위치는 주소의 # 뒤에만 있어 브라우저에서 읽는다.
  useEffect(() => {
    const update = () => setReport(readReport(locale));
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, [locale]);

  const result = t.results[report?.result ?? "arrived"];
  const placeText = {
    site: report?.place.kind === "site" ? report.place.origin : "",
    opaque: t.placeOpaque,
    unknown: t.placeUnknown,
  }[report?.place.kind ?? "unknown"];

  const tone = TONE[report?.result ?? "arrived"];

  return (
    <Card aria-live="polite" className={styles.report}>
      <div className={`${styles.result} ${styles[tone]}`}>
        <span className={styles.resultLabel}>{t.result}</span>
        <strong data-testid="arrival-result">
          {report ? result.name : "…"}
        </strong>
        {report && <p>{result.body}</p>}
      </div>
      <dl className={styles.facts}>
        <div>
          <dt>{t.scenario}</dt>
          <dd data-testid="arrival-scenario">{scenarioTitle}</dd>
        </div>
        <div>
          <dt>{t.place}</dt>
          <dd>
            <span data-testid="arrival-place" className={styles.place}>
              {report ? placeText : "…"}
            </span>
            {report?.place.kind === "site" &&
              (report.isVerified ? (
                <p className={styles.verified}>
                  <Icon name="check" size={14} />
                  {t.placeVerified}
                </p>
              ) : (
                <p>{t.placeUnverified}</p>
              ))}
          </dd>
        </div>
        <div>
          <dt>{t.arrivedAt}</dt>
          <dd>{report?.time ?? "…"}</dd>
        </div>
      </dl>
      {report?.isInFrame && <Callout as="p">{t.inFrame}</Callout>}
    </Card>
  );
};
