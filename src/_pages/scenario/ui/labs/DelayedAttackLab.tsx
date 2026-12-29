"use client";

import { useEffect, useRef, useState } from "react";
import {
  buildRedirectTarget,
  embedCode,
  findScenario,
  RedirectPreview,
  SCENARIO_I18N,
} from "@/entities/scenario";
import { EmbedSnippet } from "@/features/copy-code";
import { SITE_URL } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";
import { ScenarioHeader } from "../ScenarioHeader";

type Action = "top-redirect" | "post-message" | "form-submit" | "open-popup";

export const DelayedAttackLab = () => {
  const scenario = findScenario("delayed-attack")!;
  const locale = useLocale();
  const { lines, push, clear } = useLog();
  const [delay, setDelay] = useState(5);
  const [action, setAction] = useState<Action>("top-redirect");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [origin, setOrigin] = useState(SITE_URL);
  const t = SCENARIO_I18N["delayed-attack"][locale];
  const [showTarget, setShowTarget] = useState(false);
  const timer = useRef<number | undefined>();
  const target = buildRedirectTarget("", locale, "delayed-attack");
  const actions: { key: Action; label: string }[] = [
    { key: "top-redirect", label: t.text?.actionTopRedirect ?? "top-redirect" },
    { key: "post-message", label: t.text?.actionPostMessage ?? "post-message" },
    { key: "form-submit", label: t.text?.actionFormSubmit ?? "form-submit" },
    { key: "open-popup", label: t.text?.actionOpenPopup ?? "open-popup" },
  ];

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const preview = () => {
    push(formatMessage(t.log?.firing, { action }));
    setShowTarget(action === "top-redirect");
    switch (action) {
      case "post-message":
        push(t.log?.postMessage ?? "");
        break;
      case "form-submit":
        push(t.log?.formSubmitted ?? "");
        break;
      case "open-popup":
        push(t.log?.popupResult ?? "");
        break;
    }
  };

  const start = () => {
    let seconds = delay;
    setShowTarget(false);
    push(formatMessage(t.log?.countdown, { delay, action }));

    if (seconds === 0) {
      preview();
      return;
    }

    setRemaining(seconds);
    timer.current = window.setInterval(() => {
      seconds -= 1;
      if (seconds > 0) {
        setRemaining(seconds);
        return;
      }

      window.clearInterval(timer.current);
      setRemaining(null);
      preview();
    }, 1000);
  };

  const cancel = () => {
    window.clearInterval(timer.current);
    setRemaining(null);
    push(t.log?.cancelled ?? "");
  };

  return (
    <>
      <ScenarioHeader scenario={scenario} />
      <EmbedSnippet slug="delayed-attack" />

      <h2>{t.actionsHeading}</h2>
      <div className="kv">
        <div className="k">{t.text?.actionLabel}</div>
        <div>
          <select
            value={action}
            disabled={remaining !== null}
            onChange={e => {
              setAction(e.target.value as Action);
              setShowTarget(false);
            }}
            style={{
              background: "var(--bg-elev-2)",
              color: "var(--text)",
              border: "1px solid var(--border)",
              padding: "8px 10px",
              borderRadius: 6,
              width: "100%",
            }}
          >
            {actions.map(a => (
              <option key={a.key} value={a.key}>
                {a.label}
              </option>
            ))}
          </select>
        </div>
        <div className="k">{t.text?.delayLabel}</div>
        <div>
          <input
            type="number"
            value={delay}
            disabled={remaining !== null}
            onChange={e =>
              setDelay(
                Math.max(
                  0,
                  Math.min(120, Math.trunc(Number(e.target.value) || 0))
                )
              )
            }
            min={0}
            max={120}
          />
        </div>
      </div>
      <div className="actions">
        <button
          className="danger"
          onClick={start}
          disabled={remaining !== null}
        >
          {remaining === null
            ? t.buttons?.start
            : formatMessage(t.buttons?.remaining, { n: remaining })}
        </button>
        <button onClick={cancel} disabled={remaining === null}>
          {t.buttons?.cancel}
        </button>
        <button onClick={preview} disabled={remaining !== null}>
          {t.buttons?.fireNow}
        </button>
        <button onClick={clear}>{t.buttons?.clearLog}</button>
      </div>
      {showTarget && <RedirectPreview locale={locale} target={target} />}
      <Log lines={lines} />

      <h2>{t.text?.autoHeading}</h2>
      <p className="summary">{t.text?.autoBody}</p>
      <pre>
        {embedCode(origin, "delayed-attack", locale, t.title, { delay: 5 })}
      </pre>

      <h2>{t.explanationHeading}</h2>
      <ul>
        {t.explanation?.map((html, i) => (
          <li key={i} dangerouslySetInnerHTML={{ __html: html }} />
        ))}
      </ul>
    </>
  );
};
