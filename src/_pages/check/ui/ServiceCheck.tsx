"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/shared/config";
import {
  copyHandlers,
  formatMessage,
  trackEvent,
  useSiteOrigin,
} from "@/shared/lib";
import { ButtonLink, Callout, CodeBlock } from "@/shared/ui";
import { I18N } from "../i18n";
import { buildPrompt } from "../lib/buildPrompt";
import {
  CHECK_IDS,
  CHECK_SCENARIO,
  DEFAULT_CHECKS,
  type TCheckId,
  type TCheckResult,
  type TCheckResults,
} from "../model/checks";
import styles from "./Check.module.css";
import { CheckItem } from "./CheckItem";

interface Props {
  locale: Locale;
}

/** 고른 기능과 표시한 결과는 이 화면의 상태로만 두고 저장하거나 보내지 않는다. */
export const ServiceCheck = ({ locale }: Props) => {
  const t = I18N[locale];
  const origin = useSiteOrigin();
  const [selected, setSelected] = useState<TCheckId[]>(DEFAULT_CHECKS);
  const [results, setResults] = useState<TCheckResults>({});

  const checks = CHECK_IDS.filter(id => selected.includes(id));
  const ran = checks.filter(id => results[id] === "ran");
  const marked = checks.filter(id => results[id]);

  const toggle = (id: TCheckId) =>
    setSelected(ids =>
      ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]
    );
  const mark = (id: TCheckId, result: TCheckResult) =>
    setResults(current => ({ ...current, [id]: result }));

  const isClear = marked.length === checks.length;
  const state = ran.length > 0 ? "ran" : isClear ? "clear" : "waiting";
  const count = state === "ran" ? ran.length : marked.length;

  return (
    <div className={styles.check}>
      <fieldset className={styles.picker}>
        <legend>
          <h2>{t.pickTitle}</h2>
        </legend>
        <p>{t.pickLead}</p>
        <div className={styles.features}>
          {CHECK_IDS.map(id => (
            <label key={id} className={styles.feature}>
              <input
                type="checkbox"
                checked={selected.includes(id)}
                onChange={() => toggle(id)}
              />
              <span>
                <strong>{t.features[id].name}</strong>
                <span>{t.features[id].hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="run-title">
        <h2 id="run-title">{t.runTitle}</h2>
        <p>{t.runLead}</p>
        {checks.length === 0 && <p>{t.empty}</p>}
        <ul className={styles.items}>
          {checks.map(id => (
            <CheckItem
              key={id}
              id={id}
              locale={locale}
              origin={origin}
              result={results[id] ?? null}
              onMark={result => mark(id, result)}
            />
          ))}
        </ul>
      </section>

      {checks.length > 0 && (
        <section aria-labelledby="result-title">
          <h2 id="result-title">{t.summaryTitle}</h2>
          <div role="status" data-testid="check-summary">
            <Callout
              tone={state === "ran" ? "danger" : "note"}
              title={formatMessage(t[state].title, {
                count,
                total: checks.length,
              })}
            >
              {t[state].body}
            </Callout>
          </div>
          {ran.length > 0 && (
            <ul className={styles.fixes}>
              {ran.map(id => (
                <li key={id}>
                  <span>{t.features[id].name}</span>
                  <Link
                    href={`/${locale}/scenarios/${CHECK_SCENARIO[id]}#defense`}
                    target="_blank"
                    aria-label={`${t.features[id].name}: ${t.defense}`}
                  >
                    {t.defense}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className={styles.privacy}>{t.privacy}</p>
        </section>
      )}

      <section aria-labelledby="ai-title">
        <h2 id="ai-title">{t.aiTitle}</h2>
        <p>{t.aiLead}</p>
        <CodeBlock
          label={t.promptLabel}
          copyLabel={t.promptCopy}
          data-testid="check-prompt"
          {...copyHandlers(method =>
            trackEvent("check_prompt_copy", { method })
          )}
        >
          {buildPrompt(locale, selected, results)}
        </CodeBlock>
        <div className={styles.actions}>
          <ButtonLink variant="primary" size="lg" href={`/${locale}/skills`}>
            {t.skillLink}
          </ButtonLink>
          <ButtonLink size="lg" href={`/${locale}#scenarios`}>
            {t.scenariosLink}
          </ButtonLink>
        </div>
      </section>
    </div>
  );
};
