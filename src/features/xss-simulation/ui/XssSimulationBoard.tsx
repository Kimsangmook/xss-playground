"use client";

import {
  type CSSProperties,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Locale } from "@/shared/config";
import { escapeHtml } from "@/shared/lib";
import { SegmentedControl } from "@/shared/ui";
import styles from "./XssSimulationBoard.module.css";
import { CodeEditor } from "./CodeEditor";
import type {
  FilterMode,
  IFlowToggles,
  IPayloadPreset,
  ISimWindow,
  RenderContext,
  WindowId,
} from "../model/types";
import {
  FILTER_LABELS,
  FLOW_LABELS,
  initialWindows,
  type IStageSize,
  MIN_WINDOW_HEIGHT,
  MIN_WINDOW_WIDTH,
  RENDER_CONTEXT_LABELS,
  SCENARIO_PRESETS,
  SIM_TEXT,
  toggleLabels,
  WINDOW_CAPTIONS,
  windowOrder,
} from "../model/constants";
import { NAVIGATION_PRESET_ID, PAYLOAD_PRESETS } from "../model/payloadPresets";
import {
  buildPath,
  getAnchor,
  getEdgeAxis,
  getFlowEdges,
  getInactiveWindows,
  midpoint,
} from "../lib/flow";
import { buildRenderCode, makeRank, renderHtml } from "../lib/rendering";

const SIMULATED_ORIGIN = "https://victim.example/view";
const STEP_MS = 560;

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes
    .filter(Boolean)
    .map(className => styles[className as string] ?? className)
    .join(" ");

interface Props {
  locale: Locale;
}

export const XssSimulationBoard = ({ locale }: Props) => {
  const t = SIM_TEXT[locale];

  // 무대 크기를 재서 창을 맞춘다. 재기 전에는 CSS 격자로 같은 자리에 둔다.
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<IStageSize | null>(null);
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      const height = Math.round(entry.contentRect.height);
      setStage(current =>
        current?.width === width && current.height === height
          ? current
          : { width, height }
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const [windows, setWindows] =
    useState<Record<WindowId, ISimWindow>>(initialWindows);
  const rankSeedRef = useRef(5);
  const [activeWindow, setActiveWindow] = useState<WindowId>("attacker");
  const [payload, setPayload] = useState(PAYLOAD_PRESETS[0].payload);
  const [committedPayload, setCommittedPayload] = useState<string | null>(null);
  const [flowStage, setFlowStage] = useState(0);
  const [activePreset, setActivePreset] = useState<IPayloadPreset | null>(
    PAYLOAD_PRESETS[0]
  );
  const [toggles, setToggles] = useState<IFlowToggles>(
    PAYLOAD_PRESETS[0].toggles
  );
  const [renderContext, setRenderContext] = useState<RenderContext>("div");
  const [filterMode, setFilterMode] = useState<FilterMode>("none");
  const [pulseEdge, setPulseEdge] = useState<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const [allowNavigation, setAllowNavigation] = useState(false);

  useEffect(() => {
    if (!stage) return;
    setWindows(initialWindows(stage));
    rankSeedRef.current = 5;
  }, [stage]);

  useEffect(() => {
    document.body.classList.add("simulation-route");
    return () => document.body.classList.remove("simulation-route");
  }, []);

  const routeEdges = useMemo(() => getFlowEdges(toggles), [toggles]);
  const inactiveWindows = useMemo(() => getInactiveWindows(toggles), [toggles]);

  const sortedWindows = useMemo(
    () =>
      [...windowOrder].sort((a, b) =>
        windows[a].rank.localeCompare(windows[b].rank)
      ),
    [windows]
  );

  const zIndexById = useMemo(() => {
    const result = {} as Record<WindowId, number>;
    sortedWindows.forEach((id, index) => {
      result[id] = 20 + index;
    });
    return result;
  }, [sortedWindows]);

  // 흐름 단계에 따라 어떤 윈도우까지 데이터가 도달했는지 결정.
  // edge pulse 가 진행되면 setFlowStage 가 증가하면서 단계적으로 reveal.
  const arrivedWindows = useMemo(() => {
    const arrived = new Set<WindowId>(["attacker"]);
    for (let i = 0; i < flowStage; i += 1) {
      const edge = routeEdges[i];
      if (edge) arrived.add(edge.to);
    }
    return arrived;
  }, [flowStage, routeEdges]);

  const dbArrived = arrivedWindows.has("database");
  const serverArrived = arrivedWindows.has("server");
  const clientArrived = arrivedWindows.has("client");

  // 모든 흐름은 committedPayload(=Submit 시점 스냅샷)에서만 derive.
  // payload(=draft)는 attacker textarea 표시 용도로만 쓰인다.
  const dbValue = toggles.dbSave && dbArrived ? committedPayload ?? "" : "";
  const renderInput = toggles.dbSave ? dbValue : committedPayload ?? "";
  const serverOutput =
    toggles.serverRender && serverArrived
      ? renderHtml(renderInput, renderContext, filterMode)
      : "";
  const clientSource = toggles.serverRender
    ? serverOutput
    : toggles.dbSave
    ? dbValue
    : committedPayload ?? "";
  const clientHtml = clientArrived
    ? toggles.unsafeSink
      ? clientSource
      : escapeHtml(clientSource)
    : "";
  const navigationExample = activePreset?.id === NAVIGATION_PRESET_ID;
  const navigationAllowed = allowNavigation && toggles.unsafeSink;
  const navigationStatus = navigationAllowed
    ? t.navigationAllowed
    : t.navigationBlocked;
  const presetResult =
    filterMode === "none" && activePreset?.context === renderContext
      ? activePreset.result?.[locale]
      : undefined;
  const lastEvent =
    committedPayload === null
      ? t.idle
      : !clientArrived
      ? t.activePath
      : navigationExample
      ? navigationStatus
      : toggles.unsafeSink
      ? presetResult ?? t.customResult
      : t.safeRender;
  const serverCode = buildRenderCode(renderContext, filterMode);
  const windowTitles: Record<WindowId, string> = {
    attacker: t.attackInput,
    database: t.database,
    server: t.serverRender,
    client: t.frontClient,
  };

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(timer => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const bringToFront = useCallback((id: WindowId) => {
    setActiveWindow(id);
    rankSeedRef.current += 1;
    const next = rankSeedRef.current;
    setWindows(current => ({
      ...current,
      [id]: { ...current[id], rank: makeRank(next) },
    }));
  }, []);

  const moveWindow = useCallback(
    (id: WindowId, nextX: number, nextY: number) => {
      setWindows(current => ({
        ...current,
        [id]: {
          ...current[id],
          x: Math.max(0, Math.round(nextX)),
          y: Math.max(0, Math.round(nextY)),
        },
      }));
    },
    []
  );

  const resizeWindow = useCallback(
    (id: WindowId, width: number, height: number) => {
      setWindows(current => ({
        ...current,
        [id]: {
          ...current[id],
          width: Math.max(MIN_WINDOW_WIDTH, Math.round(width)),
          height: Math.max(MIN_WINDOW_HEIGHT, Math.round(height)),
        },
      }));
    },
    []
  );

  const startDrag = (event: React.PointerEvent, id: WindowId) => {
    event.preventDefault();
    bringToFront(id);
    const startX = event.clientX;
    const startY = event.clientY;
    const startWindow = windows[id];

    const onMove = (moveEvent: PointerEvent) => {
      moveWindow(
        id,
        startWindow.x + moveEvent.clientX - startX,
        startWindow.y + moveEvent.clientY - startY
      );
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const startResize = (event: React.PointerEvent, id: WindowId) => {
    event.preventDefault();
    event.stopPropagation();
    bringToFront(id);
    const startX = event.clientX;
    const startY = event.clientY;
    const startWindow = windows[id];

    const onMove = (moveEvent: PointerEvent) => {
      resizeWindow(
        id,
        startWindow.width + moveEvent.clientX - startX,
        startWindow.height + moveEvent.clientY - startY
      );
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const resetFlow = useCallback(() => {
    clearTimers();
    setActiveWindow("attacker");
    setPulseEdge(null);
    setFlowStage(0);
    setCommittedPayload(null);
  }, [clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  const startFlow = () => {
    resetFlow();
    setCommittedPayload(payload);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFlowStage(routeEdges.length);
      return;
    }

    routeEdges.forEach((_, index) => {
      const startedAt = index * STEP_MS;
      const pulseTimer = window.setTimeout(() => {
        setPulseEdge(index);
      }, startedAt);
      const arriveTimer = window.setTimeout(() => {
        setFlowStage(index + 1);
        setPulseEdge(null);
      }, startedAt + STEP_MS);
      timersRef.current.push(pulseTimer, arriveTimer);
    });
  };

  const applyPayloadPreset = (preset: IPayloadPreset) => {
    resetFlow();
    setActivePreset(preset);
    setAllowNavigation(false);
    setPayload(preset.payload);
    setToggles(preset.toggles);
    setRenderContext(preset.context);
    setFilterMode(preset.filter);
  };

  const resetLayout = () => {
    resetFlow();
    setWindows(initialWindows(stage ?? undefined));
    rankSeedRef.current = 5;
  };

  const updateToggles = (next: IFlowToggles) => {
    resetFlow();
    setToggles(next);
  };

  const updateContext = (next: RenderContext) => {
    resetFlow();
    setRenderContext(next);
  };

  const updateFilter = (next: FilterMode) => {
    resetFlow();
    setFilterMode(next);
  };

  const flowProgress = (
    <ol className={cx("sim-flow-progress")} aria-label={t.flowProgress}>
      {(["attacker", ...routeEdges.map(edge => edge.to)] as WindowId[]).map(
        (id, index) => {
          const current =
            pulseEdge === null ? flowStage === index : pulseEdge + 1 === index;
          return (
            <li
              key={id}
              className={cx(index <= flowStage && "reached")}
              aria-current={current ? "step" : undefined}
            >
              {windowTitles[id]}
            </li>
          );
        }
      )}
    </ol>
  );

  const renderWindowBody = (id: WindowId) => {
    if (id === "attacker") {
      return (
        <div className={cx("sim-panel-body", "sim-attacker-body")}>
          <div className={cx("sim-field-label")}>{t.rawPayload}</div>
          <CodeEditor
            className={cx("sim-payload-editor")}
            value={payload}
            language="html"
            onChange={next => {
              resetFlow();
              setActivePreset(null);
              setPayload(next);
            }}
            ariaLabel={t.rawPayload}
          />
          {navigationExample && (
            <label className={cx("sim-navigation-toggle")}>
              <input
                type="checkbox"
                checked={allowNavigation}
                onChange={event => {
                  resetFlow();
                  setAllowNavigation(event.target.checked);
                }}
              />
              {t.allowNavigation}
            </label>
          )}
          <button className={cx("sim-submit-button")} onClick={startFlow}>
            {t.submit}
          </button>
        </div>
      );
    }

    if (id === "database") {
      return (
        <div className={cx("sim-panel-body", "sim-db-body")}>
          <div className={cx("sim-db-record")} aria-label={t.storedRecord}>
            <div className={cx("sim-db-record-label")}>{t.storedRecord}</div>
            <pre>{toggles.dbSave ? dbValue : t.emptyDb}</pre>
          </div>
        </div>
      );
    }

    if (id === "server") {
      return (
        <div className={cx("sim-panel-body", "sim-server-body")}>
          <CodeEditor
            className={cx("sim-render-editor")}
            value={serverCode}
            language="javascript"
            readOnly
            ariaLabel={t.renderFunction}
          />
          <div className={cx("sim-field-label")}>{t.serverOutput}</div>
          <CodeEditor
            className={cx("sim-html-output")}
            value={serverOutput}
            language="html"
            readOnly
            ariaLabel={t.serverOutput}
          />
        </div>
      );
    }

    return (
      <div className={cx("sim-panel-body", "sim-client-body")}>
        <div className={cx("i-browser")}>
          <div className={cx("i-browser-hd")}>
            <span className={cx("i-browser-dot")} />
            <span className={cx("i-browser-dot")} />
            <span className={cx("i-browser-dot")} />
            <div className={cx("i-browser-url")}>
              <input
                type="text"
                value={SIMULATED_ORIGIN}
                readOnly
                aria-label={t.addressBar}
              />
            </div>
          </div>
          <div className={cx("i-browser-bd")}>
            {clientArrived ? (
              <div className={cx("i-browser-output")}>
                <p>{t.modeledOutput}</p>
                <pre className={cx("i-browser-text")}>{clientHtml}</pre>
                <p>{t.observedOutput}</p>
                {navigationExample && (
                  <dl className={cx("sim-navigation-result")}>
                    <dt>{t.navigationFrom}</dt>
                    <dd>
                      <code>{SIMULATED_ORIGIN}</code>
                    </dd>
                    <dt>{t.navigationTo}</dt>
                    <dd>
                      <code>{`/${locale}/redirected?from=top-redirect`}</code>
                    </dd>
                    <dt>{t.lastEvent}</dt>
                    <dd>{navigationStatus}</dd>
                  </dl>
                )}
              </div>
            ) : (
              <div className={cx("i-browser-empty")}>
                {committedPayload === null ? t.idle : t.activePath}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={cx("sim-board")}>
      <header className={cx("sim-topbar")}>
        <div className={cx("sim-heading")}>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        {flowProgress}
        <p className={cx("sim-status")} role="status">
          <span>{t.lastEvent}</span>
          <strong>{lastEvent}</strong>
        </p>
      </header>
      <div className={cx("sim-guide")}>
        <p>
          {t.guide} <span>{t.resultRule}</span>
        </p>
        <button onClick={resetLayout}>{t.reset}</button>
      </div>

      <div className={cx("sim-body")}>
        <aside
          className={cx("sim-panel", "sim-examples")}
          aria-label={t.payloadDeck}
        >
          <h2>{t.payloadDeck}</h2>
          <div className={cx("sim-example-list")}>
            {PAYLOAD_PRESETS.map(preset => (
              <button
                key={preset.id}
                aria-pressed={activePreset?.id === preset.id}
                onClick={() => applyPayloadPreset(preset)}
              >
                {preset.label[locale]}
              </button>
            ))}
          </div>
        </aside>

        <div
          ref={stageRef}
          className={cx("sim-stage", stage ? "measured" : "pending")}
        >
          {stage && (
            <svg
              className={cx("sim-arrows")}
              viewBox={`0 0 ${stage.width} ${stage.height}`}
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="sim-arrow-active"
                  markerWidth="12"
                  markerHeight="12"
                  refX="10"
                  refY="6"
                  orient="auto"
                >
                  <path
                    className={cx("sim-arrowhead")}
                    d="M 0 0 L 12 6 L 0 12 z"
                  />
                </marker>
              </defs>
              {routeEdges.map((edge, index) => {
                const axis = getEdgeAxis(windows[edge.from], windows[edge.to]);
                const from = getAnchor(
                  windows[edge.from],
                  windows[edge.to],
                  axis
                );
                const to = getAnchor(
                  windows[edge.to],
                  windows[edge.from],
                  axis
                );
                const pulse = midpoint(from, to);
                return (
                  <g key={`${edge.from}-${edge.to}-${edge.label}`}>
                    <path
                      className={cx(
                        "sim-arrow",
                        pulseEdge === index && "pulse"
                      )}
                      d={buildPath(from, to, axis)}
                      markerEnd="url(#sim-arrow-active)"
                    />
                    <text
                      x={pulse.x}
                      y={pulse.y - 10}
                      textAnchor="middle"
                      className={cx("sim-edge-label")}
                    >
                      {FLOW_LABELS[edge.label][locale]}
                    </text>
                    {pulseEdge === index && (
                      <circle
                        className={cx("sim-flow-dot")}
                        cx={pulse.x}
                        cy={pulse.y}
                        r="7"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          )}

          {windowOrder.map(id => {
            const win = windows[id];
            return (
              <section
                key={id}
                className={cx(
                  "sim-window",
                  `sim-window-${id}`,
                  activeWindow === id && "active",
                  inactiveWindows.has(id) && "inactive"
                )}
                aria-labelledby={`sim-window-${id}`}
                // 끌어서 옮기고 크기를 바꾸므로 자리 값만 변수로 넘긴다.
                style={
                  {
                    "--x": `${win.x}px`,
                    "--y": `${win.y}px`,
                    "--w": `${win.width}px`,
                    "--h": `${win.height}px`,
                    "--z": zIndexById[id],
                  } as CSSProperties
                }
                onPointerDown={() => bringToFront(id)}
              >
                <div
                  className={cx("sim-window-header")}
                  onPointerDown={event => startDrag(event, id)}
                >
                  <span
                    className={cx("sim-role-icon", `sim-role-icon-${id}`)}
                    aria-hidden="true"
                  />
                  <strong id={`sim-window-${id}`}>{windowTitles[id]}</strong>
                  <small>{WINDOW_CAPTIONS[id][locale]}</small>
                </div>
                {renderWindowBody(id)}
                <span
                  className={cx("sim-resize-handle")}
                  aria-hidden="true"
                  onPointerDown={event => startResize(event, id)}
                />
              </section>
            );
          })}
        </div>

        <aside
          className={cx("sim-panel", "sim-composer")}
          aria-label={t.renderComposer}
        >
          <h2>{t.renderComposer}</h2>

          <div className={cx("sim-composer-section")}>
            <h3>{t.flowPresets}</h3>
            <SegmentedControl
              fill
              columns={2}
              label={t.flowPresets}
              value={
                SCENARIO_PRESETS.find(
                  preset =>
                    JSON.stringify(preset.toggles) === JSON.stringify(toggles)
                )?.label.en ?? null
              }
              onChange={next => {
                const preset = SCENARIO_PRESETS.find(
                  item => item.label.en === next
                );
                if (preset) updateToggles(preset.toggles);
              }}
              options={SCENARIO_PRESETS.map(preset => ({
                value: preset.label.en,
                label: preset.label[locale],
              }))}
            />
          </div>

          <div className={cx("sim-composer-section")}>
            <h3>{t.toggles}</h3>
            <div className={cx("sim-toggle-list")}>
              {toggleLabels.map(([key, label]) => (
                <button
                  key={key}
                  role="switch"
                  aria-checked={toggles[key]}
                  className={cx("sim-toggle")}
                  onClick={() =>
                    updateToggles({ ...toggles, [key]: !toggles[key] })
                  }
                >
                  {label[locale]}
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div className={cx("sim-composer-section")}>
            <h3>{t.renderContext}</h3>
            <SegmentedControl
              fill
              columns={2}
              label={t.renderContext}
              value={renderContext}
              onChange={updateContext}
              options={(
                Object.keys(RENDER_CONTEXT_LABELS) as RenderContext[]
              ).map(context => ({
                value: context,
                label: RENDER_CONTEXT_LABELS[context][locale],
              }))}
            />
          </div>

          <div className={cx("sim-composer-section")}>
            <h3>{t.filterMode}</h3>
            <SegmentedControl
              fill
              columns={2}
              label={t.filterMode}
              value={filterMode}
              onChange={updateFilter}
              options={(Object.keys(FILTER_LABELS) as FilterMode[]).map(
                mode => ({ value: mode, label: FILTER_LABELS[mode][locale] })
              )}
            />
            <p className={cx("sim-hint")}>{t.filterHint}</p>
          </div>
        </aside>
      </div>
    </div>
  );
};
