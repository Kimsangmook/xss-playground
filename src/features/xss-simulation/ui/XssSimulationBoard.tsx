"use client";

import { type KeyboardEvent, useMemo, useRef, useState } from "react";
import type { Locale } from "@/shared/config";
import { trackEvent } from "@/shared/lib";
import { Button, Kbd, moveFocus, SegmentedControl } from "@/shared/ui";
import { SIM_TEXT } from "../i18n";
import { buildPage } from "../lib/buildPage";
import { FLOW_STEPS, PRESETS } from "../model/presets";
import type {
  IPagePlan,
  IPreset,
  ISimSettings,
  TContext,
  TDefense,
  TFlow,
} from "../model/types";
import { CodeEditor } from "./CodeEditor";
import { ResultPane } from "./ResultPane";
import styles from "./Simulator.module.css";

const FLOWS: TFlow[] = ["stored", "reflected", "dom", "message"];
const CONTEXTS: TContext[] = ["html", "attr", "textarea", "script", "href"];
const DEFENSES: TDefense[] = ["none", "escape", "stripScript", "csp"];

const settingsOf = ({ flow, context, defense }: ISimSettings) => ({
  flow,
  context,
  defense,
});

const randomId = () => {
  const bytes = new Uint8Array(12);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, byte => byte.toString(36).padStart(2, "0")).join("");
};

interface IRunState {
  key: string;
  current: IPagePlan;
  safe: IPagePlan;
}

interface Props {
  locale: Locale;
}

export const XssSimulationBoard = ({ locale }: Props) => {
  const text = SIM_TEXT[locale];
  const [preset, setPreset] = useState<IPreset>(PRESETS[0]);
  const [code, setCode] = useState(PRESETS[0].payload);
  const [settings, setSettings] = useState<ISimSettings>(
    settingsOf(PRESETS[0])
  );
  const [compare, setCompare] = useState(false);
  // 실행은 누를 때만 한다. 코드나 설정이 바뀌면 지난 결과를 지운다.
  const [run, setRun] = useState<IRunState | null>(null);
  const resultRef = useRef<HTMLElement>(null);

  const build = (target: ISimSettings, key: string, nonce: string) =>
    buildPage(code, target, { locale, text: text.page, key, nonce });

  // 실행 전에도 설정이 소스를 어떻게 바꾸는지 보여 준다.
  const preview = useMemo(
    () =>
      buildPage(code, settings, {
        locale,
        text: text.page,
        key: "preview",
        nonce: "r4nd0m",
      }),
    [code, settings, locale, text.page]
  );
  const shown = run?.current ?? preview;

  const modified =
    code !== preset.payload ||
    JSON.stringify(settings) !== JSON.stringify(settingsOf(preset));

  const pick = (next: IPreset) => {
    setPreset(next);
    setCode(next.payload);
    setSettings(settingsOf(next));
    setRun(null);
  };

  const change = (patch: Partial<ISimSettings>) => {
    setSettings(current => ({ ...current, ...patch }));
    setRun(null);
  };

  const start = () => {
    const key = `sim_${randomId()}`;
    const nonce = randomId();
    setRun({
      key,
      current: build(settings, key, nonce),
      safe: build({ ...settings, defense: "escape" }, `${key}_safe`, nonce),
    });
    // 고른 항목의 이름만 남긴다. 적은 코드와 실행 결과는 보내지 않는다.
    trackEvent("simulator_run", {
      example: preset.id,
      code_edited: code === preset.payload ? "no" : "yes",
      ...settings,
    });
    // 한 줄로 쌓이는 좁은 화면에서는 결과가 아래에 있어 그리로 옮겨 준다.
    if (window.matchMedia("(max-width: 1099px)").matches) {
      resultRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  };

  const reset = () => {
    pick(PRESETS[0]);
    setCompare(false);
  };

  const onShortcut = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    event.stopPropagation();
    start();
  };

  return (
    <div
      data-simulator
      className={compare ? `${styles.board} ${styles.comparing}` : styles.board}
      onKeyDownCapture={onShortcut}
    >
      <header className={styles.toolbar}>
        <h1>{text.title}</h1>
        <p>{text.notice}</p>
        <Button size="sm" onClick={reset}>
          {text.reset}
        </Button>
      </header>

      <div className={styles.workspace}>
        <nav className={styles.examples} aria-label={text.examples}>
          <h2>{text.examples}</h2>
          <ul onKeyDown={moveFocus}>
            {PRESETS.map(item => (
              <li key={item.id}>
                <button
                  type="button"
                  className={styles.example}
                  aria-pressed={item.id === preset.id}
                  tabIndex={item.id === preset.id ? 0 : -1}
                  onClick={() => pick(item)}
                >
                  <span>{item.label[locale]}</span>
                  <small>{text.flows[item.flow]}</small>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section
          className={`${styles.panel} ${styles.settings}`}
          aria-label={text.settings}
        >
          <div className={styles.setting}>
            <h3>{text.flow}</h3>
            <SegmentedControl
              fill
              label={text.flow}
              value={settings.flow}
              onChange={flow => change({ flow })}
              options={FLOWS.map(value => ({
                value,
                label: text.flows[value],
              }))}
            />
          </div>
          <div className={styles.setting}>
            <h3>{text.context}</h3>
            <SegmentedControl
              fill
              label={text.context}
              value={settings.context}
              onChange={context => change({ context })}
              options={CONTEXTS.map(value => ({
                value,
                label: text.contexts[value],
              }))}
            />
          </div>
          <div className={styles.setting}>
            <h3>{text.defense}</h3>
            <SegmentedControl
              fill
              label={text.defense}
              value={settings.defense}
              onChange={defense => change({ defense })}
              options={DEFENSES.map(value => ({
                value,
                label: text.defenses[value],
              }))}
            />
          </div>
          <ol className={styles.path} aria-label={text.path}>
            {FLOW_STEPS[settings.flow].map(step => (
              <li key={step}>{text.steps[step]}</li>
            ))}
          </ol>
          <p className={styles.hint}>{text.defenseHints[settings.defense]}</p>
        </section>

        <div className={styles.compose}>
          <section className={styles.panel} aria-labelledby="sim-editor">
            <div className={styles.panelHead}>
              <h2 id="sim-editor">{text.editor}</h2>
              <span
                className={styles.modified}
                data-on={modified}
                aria-hidden={!modified}
              >
                {text.modified}
              </span>
              <Button
                size="sm"
                variant="quiet"
                disabled={!modified}
                onClick={() => pick(preset)}
              >
                {text.revert}
              </Button>
              <Button
                size="sm"
                variant="primary"
                aria-keyshortcuts="Control+Enter Meta+Enter"
                onClick={start}
              >
                {text.run}
                <Kbd>Ctrl/⌘ ↵</Kbd>
              </Button>
            </div>
            <div className={styles.editorWrap}>
              <CodeEditor
                value={code}
                label={text.editor}
                onChange={next => {
                  setCode(next);
                  setRun(null);
                }}
              />
            </div>
          </section>

          <section
            className={`${styles.panel} ${styles.source}`}
            aria-labelledby="sim-source"
          >
            <div className={styles.panelHead}>
              <h2 id="sim-source">{text.source}</h2>
            </div>
            <pre tabIndex={0} aria-labelledby="sim-source" data-testid="source">
              {shown.source.map((segment, index) =>
                segment.mark ? (
                  <mark key={index}>{segment.text}</mark>
                ) : (
                  <span key={index}>{segment.text}</span>
                )
              )}
            </pre>
          </section>
        </div>

        <section
          ref={resultRef}
          className={styles.result}
          aria-labelledby="sim-result"
        >
          <div className={styles.resultHead}>
            <h2 id="sim-result">{text.result}</h2>
            <button
              type="button"
              role="switch"
              aria-checked={compare}
              className={styles.switch}
              onClick={() => setCompare(current => !current)}
            >
              {text.compare}
              <span aria-hidden="true" />
            </button>
          </div>
          <div className={styles.panes}>
            <ResultPane
              text={text}
              name={text.paneCurrent}
              showName={compare}
              url={shown.url}
              run={run ? { key: run.key, plan: run.current } : null}
            />
            {compare && (
              <ResultPane
                text={text}
                name={text.paneSafe}
                showName
                url={(run?.safe ?? preview).url}
                run={run ? { key: `${run.key}_safe`, plan: run.safe } : null}
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
