"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/shared/config";
import { escapeHtml } from "@/shared/lib";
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
  initialWindows,
  MIN_WINDOW_HEIGHT,
  MIN_WINDOW_WIDTH,
  RENDER_CONTEXT_LABELS,
  SCENARIO_PRESETS,
  SIM_TEXT,
  toggleLabels,
  windowOrder,
} from "../model/constants";
import { NAVIGATION_PRESET_ID, PAYLOAD_PRESETS } from "../model/payloadPresets";
import {
  buildPath,
  getAnchor,
  getFlowEdges,
  getInactiveWindows,
  midpoint,
} from "../lib/flow";
import { buildRenderCode, makeRank, renderHtml } from "../lib/rendering";

const SIMULATOR_MIN_WIDTH = 1366;
const SIMULATED_ORIGIN = "https://victim.example/view";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes
    .filter(Boolean)
    .map(className => styles[className as string] ?? className)
    .join(" ");

/**
 * 모바일 탭은 가로 4분할 공간에 들어가야 해서 windowTitles(긴 라벨) 대신 줄임 라벨을 쓴다.
 * locale 별로 자연스러운 단축어를 직접 정의.
 */
const SHORT_TAB_LABELS: Record<WindowId, Record<Locale, string>> = {
  attacker: { ko: "공격", en: "Attacker", ja: "攻撃", zh: "攻击" },
  database: { ko: "DB", en: "DB", ja: "DB", zh: "DB" },
  server: { ko: "서버", en: "Server", ja: "サーバー", zh: "服务器" },
  client: { ko: "클라이언트", en: "Client", ja: "クライアント", zh: "客户端" },
};

interface IXssSimulationBoardProps {
  locale: Locale;
}

export const XssSimulationBoard = ({ locale }: IXssSimulationBoardProps) => {
  const t = SIM_TEXT[locale];

  // 모바일 viewport 분기. SSR/hydration 안전을 위해 초기값은 false(=데스크탑 가정) 로 두고
  // 마운트 후 실제 viewport 측정. matchMedia 로 리사이즈도 추적해 회전/창 크기 변경에 반응.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia(`(max-width: ${SIMULATOR_MIN_WIDTH - 1}px)`);
    const apply = () => setIsMobile(mql.matches);
    apply();
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, []);

  const [windows, setWindows] =
    useState<Record<WindowId, ISimWindow>>(initialWindows);
  const rankSeedRef = useRef(5);
  // SSR 마크업과 첫 paint 가 흔들리지 않도록 데스크탑·모바일 공통 초기값으로 통일.
  // 모바일에서 첫 탭이 attacker 인 것이 자연스럽고, 데스크탑에서는 z-index/border 강조만
  // 영향이라 시각 영향이 거의 없다.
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  /**
   * 모바일 전용: payload deck + render composer 를 묶은 sheet drawer 열림 여부.
   * 데스크탑 isSidebarOpen 과 의미가 달라서 별도 state.
   */
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  const mobileSheet = useRef<HTMLDialogElement>(null);
  const mobileSheetTrigger = useRef<HTMLButtonElement>(null);
  const timersRef = useRef<number[]>([]);
  const [allowNavigation, setAllowNavigation] = useState(false);

  useEffect(() => {
    if (!isMobile) mobileSheet.current?.close();
  }, [isMobile]);

  useEffect(() => {
    document.body.classList.add("simulation-route");
    return () => {
      document.body.classList.remove("simulation-route");
      document.body.classList.remove("simulation-sidebar-open");
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("simulation-sidebar-open", isSidebarOpen);
  }, [isSidebarOpen]);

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
          x: Math.max(16, Math.round(nextX)),
          y: Math.max(16, Math.round(nextY)),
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
      if (isMobile) setActiveWindow("client");
      return;
    }

    const stepMs = isMobile ? 1200 : 560;
    const travelMs = isMobile ? 480 : stepMs;
    routeEdges.forEach((edge, index) => {
      const startedAt = index * stepMs;
      const pulseTimer = window.setTimeout(() => {
        setPulseEdge(index);
      }, startedAt);
      const arriveTimer = window.setTimeout(() => {
        setFlowStage(index + 1);
        setPulseEdge(null);
        if (isMobile) setActiveWindow(edge.to);
      }, startedAt + travelMs);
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
    setWindows(initialWindows());
    rankSeedRef.current = 5;
    mobileSheet.current?.close();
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

  const goBack = () => {
    // 다른 사이트에서 바로 들어왔다면 뒤로 가지 않고 홈으로 간다.
    const isFromHere = document.referrer.startsWith(window.location.origin);
    if (isFromHere && window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = `/${locale}`;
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
            ariaLabel="render function"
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
                aria-label="address bar"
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

  // 양쪽 layout 을 항상 함께 반환. CSS @media 가 viewport 에 맞춰 한쪽만 display 한다.
  // - viewport >= SIMULATOR_MIN_WIDTH: .xss-simulation-page 만 보임 (데스크탑 4-pane)
  // - viewport <  SIMULATOR_MIN_WIDTH: .xss-simulation-mobile 만 보임 (탭 + sheet)
  // 첫 paint 부터 CSS 가 결정하므로 hydration flash 없음.
  return (
    <>
      <div className={cx("xss-simulation-mobile")}>
        <header className={cx("sim-mobile-topbar")}>
          <button
            className={cx("sim-mobile-topbar-icon-button")}
            ref={mobileSheetTrigger}
            onClick={() => {
              mobileSheet.current?.showModal();
              setIsMobileSheetOpen(true);
            }}
            aria-label={t.payloadDeck}
            aria-haspopup="dialog"
            aria-controls="sim-mobile-sheet"
            aria-expanded={isMobileSheetOpen}
          >
            {/* 햄버거 — payload + composer 묶음을 sheet drawer 로 연다 */}
            <span />
            <span />
            <span />
          </button>
          <div className={cx("sim-mobile-topbar-title")}>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
          <button
            className={cx("sim-mobile-submit")}
            onClick={startFlow}
            aria-label={t.submit}
          >
            {t.submit}
          </button>
        </header>

        <div className={cx("sim-mobile-event")} role="status">
          <span>{t.lastEvent}</span>
          <strong>{lastEvent}</strong>
        </div>

        <div className={cx("sim-mobile-guide")}>
          <div>{t.guide}</div>
          <div>{t.resultRule}</div>
          {flowProgress}
        </div>

        <nav className={cx("sim-mobile-tabs")} role="tablist">
          {windowOrder.map(id => {
            const isActive = activeWindow === id;
            const isPulsing =
              pulseEdge !== null && routeEdges[pulseEdge]?.to === id;
            const isArrived = arrivedWindows.has(id);
            const isInactive = inactiveWindows.has(id);
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                disabled={isInactive}
                className={cx(
                  "sim-mobile-tab",
                  isActive && "active",
                  isPulsing && "pulsing",
                  isArrived && "arrived",
                  isInactive && "inactive"
                )}
                onClick={() => setActiveWindow(id)}
              >
                {/* Chrome 의 favicon 자리 — sim-role-icon 으로 윈도우 타입 시각화 */}
                <span
                  className={cx("sim-role-icon", `sim-role-icon-${id}`)}
                  aria-hidden="true"
                >
                  <span />
                </span>
                <span className={cx("sim-mobile-tab-label")}>
                  {SHORT_TAB_LABELS[id][locale]}
                </span>
              </button>
            );
          })}
        </nav>

        <main className={cx("sim-mobile-pane")}>
          <div className={cx("sim-mobile-pane-header")}>
            <strong>{windowTitles[activeWindow]}</strong>
            <small>{windows[activeWindow].caption}</small>
          </div>
          <div className={cx("sim-mobile-pane-body")}>
            {renderWindowBody(activeWindow)}
          </div>
        </main>

        <dialog
          ref={mobileSheet}
          id="sim-mobile-sheet"
          className={cx("sim-mobile-sheet")}
          aria-labelledby="sim-mobile-sheet-title"
          onClose={() => {
            setIsMobileSheetOpen(false);
            mobileSheetTrigger.current?.focus();
          }}
          onClick={event => {
            if (event.target === event.currentTarget)
              event.currentTarget.close();
          }}
          onKeyDown={event => {
            if (event.key !== "Tab") return;
            const buttons =
              event.currentTarget.querySelectorAll<HTMLButtonElement>(
                "button:not(:disabled)"
              );
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && event.target === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && event.target === last) {
              event.preventDefault();
              first.focus();
            }
          }}
        >
          <div className={cx("sim-mobile-sheet-panel")}>
            <header className={cx("sim-mobile-sheet-header")}>
              <strong id="sim-mobile-sheet-title">{t.payloadDeck}</strong>
              <button
                onClick={() => mobileSheet.current?.close()}
                aria-label={t.close}
              >
                ×
              </button>
            </header>

            <section className={cx("sim-mobile-sheet-section")}>
              <div className={cx("floating-panel-title")}>{t.payloadDeck}</div>
              {PAYLOAD_PRESETS.map(preset => (
                <button
                  key={preset.id}
                  className={cx(
                    "payload-gear-button",
                    activePreset?.id === preset.id && "active"
                  )}
                  onClick={() => {
                    applyPayloadPreset(preset);
                    mobileSheet.current?.close();
                  }}
                >
                  {preset.label[locale]}
                </button>
              ))}
            </section>

            <section className={cx("sim-mobile-sheet-section")}>
              <div className={cx("floating-panel-title")}>
                {t.renderComposer}
              </div>

              <div className={cx("composer-section")}>
                <div className={cx("composer-label")}>{t.flowPresets}</div>
                <div className={cx("composer-button-grid")}>
                  {SCENARIO_PRESETS.map(preset => (
                    <button
                      key={preset.label.en}
                      className={cx(
                        JSON.stringify(preset.toggles) ===
                          JSON.stringify(toggles) && "active"
                      )}
                      onClick={() => updateToggles(preset.toggles)}
                    >
                      {preset.label[locale]}
                    </button>
                  ))}
                </div>
              </div>

              <div className={cx("composer-section")}>
                <div className={cx("composer-label")}>{t.toggles}</div>
                {toggleLabels.map(([key, label]) => (
                  <button
                    key={key}
                    className={cx("composer-toggle", toggles[key] && "active")}
                    onClick={() =>
                      updateToggles({ ...toggles, [key]: !toggles[key] })
                    }
                    aria-pressed={toggles[key]}
                  >
                    <span />
                    {label[locale]}
                  </button>
                ))}
              </div>

              <div className={cx("composer-section")}>
                <div className={cx("composer-label")}>{t.renderContext}</div>
                <div className={cx("composer-button-grid")}>
                  {(Object.keys(RENDER_CONTEXT_LABELS) as RenderContext[]).map(
                    context => (
                      <button
                        key={context}
                        className={cx(renderContext === context && "active")}
                        onClick={() => updateContext(context)}
                      >
                        {RENDER_CONTEXT_LABELS[context][locale]}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className={cx("composer-section")}>
                <div className={cx("composer-label")}>{t.filterMode}</div>
                <div className={cx("composer-button-grid")}>
                  {(Object.keys(FILTER_LABELS) as FilterMode[]).map(mode => (
                    <button
                      key={mode}
                      className={cx(filterMode === mode && "active")}
                      onClick={() => updateFilter(mode)}
                    >
                      {FILTER_LABELS[mode][locale]}
                    </button>
                  ))}
                </div>
                <p className={cx("composer-hint")}>{t.filterHint}</p>
              </div>
            </section>

            <footer className={cx("sim-mobile-sheet-footer")}>
              <button onClick={resetLayout}>{t.reset}</button>
              <button onClick={goBack}>{t.back}</button>
            </footer>
          </div>
        </dialog>
      </div>

      <div className={cx("xss-simulation-page")}>
        <div className={cx("simulation-grid-bg")} aria-hidden="true" />

        <header className={cx("simulation-topbar")}>
          <div>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
          <div className={cx("simulation-top-actions")}>
            <button onClick={goBack}>{t.back}</button>
            <button onClick={() => setIsSidebarOpen(open => !open)}>
              {isSidebarOpen ? t.closeSidebar : t.openSidebar}
            </button>
            <span className={cx("simulation-event")} role="status">
              {t.lastEvent} · {lastEvent}
            </span>
            <button onClick={resetLayout}>{t.reset}</button>
          </div>
        </header>

        <div className={cx("simulation-guide")}>
          <span>{t.guide}</span>
          {flowProgress}
          <strong>{t.resultRule}</strong>
        </div>

        <aside className={cx("payload-gear-panel")} aria-label={t.payloadDeck}>
          <div className={cx("floating-panel-title")}>{t.payloadDeck}</div>
          {PAYLOAD_PRESETS.map(preset => (
            <button
              key={preset.id}
              className={cx(
                "payload-gear-button",
                activePreset?.id === preset.id && "active"
              )}
              onClick={() => applyPayloadPreset(preset)}
            >
              {preset.label[locale]}
            </button>
          ))}
        </aside>

        <aside
          className={cx("render-composer-panel")}
          aria-label={t.renderComposer}
        >
          <div className={cx("floating-panel-title")}>{t.renderComposer}</div>

          <div className={cx("composer-section")}>
            <div className={cx("composer-label")}>{t.flowPresets}</div>
            <div className={cx("composer-button-grid")}>
              {SCENARIO_PRESETS.map(preset => (
                <button
                  key={preset.label.en}
                  className={cx(
                    JSON.stringify(preset.toggles) ===
                      JSON.stringify(toggles) && "active"
                  )}
                  onClick={() => updateToggles(preset.toggles)}
                >
                  {preset.label[locale]}
                </button>
              ))}
            </div>
          </div>

          <div className={cx("composer-section")}>
            <div className={cx("composer-label")}>{t.toggles}</div>
            {toggleLabels.map(([key, label]) => (
              <button
                key={key}
                className={cx("composer-toggle", toggles[key] && "active")}
                onClick={() =>
                  updateToggles({ ...toggles, [key]: !toggles[key] })
                }
                aria-pressed={toggles[key]}
              >
                <span />
                {label[locale]}
              </button>
            ))}
          </div>

          <div className={cx("composer-section")}>
            <div className={cx("composer-label")}>{t.renderContext}</div>
            <div className={cx("composer-button-grid")}>
              {(Object.keys(RENDER_CONTEXT_LABELS) as RenderContext[]).map(
                context => (
                  <button
                    key={context}
                    className={cx(renderContext === context && "active")}
                    onClick={() => updateContext(context)}
                  >
                    {RENDER_CONTEXT_LABELS[context][locale]}
                  </button>
                )
              )}
            </div>
          </div>

          <div className={cx("composer-section")}>
            <div className={cx("composer-label")}>{t.filterMode}</div>
            <div className={cx("composer-button-grid")}>
              {(Object.keys(FILTER_LABELS) as FilterMode[]).map(mode => (
                <button
                  key={mode}
                  className={cx(filterMode === mode && "active")}
                  onClick={() => updateFilter(mode)}
                >
                  {FILTER_LABELS[mode][locale]}
                </button>
              ))}
            </div>
            <p className={cx("composer-hint")}>{t.filterHint}</p>
          </div>
        </aside>

        <main className={cx("simulation-stage")}>
          <svg
            className={cx("simulation-arrows")}
            viewBox="0 0 1260 820"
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
                  className={cx("simulation-arrowhead")}
                  d="M 0 0 L 12 6 L 0 12 z"
                />
              </marker>
            </defs>
            {routeEdges.map((edge, index) => {
              const from = getAnchor(windows[edge.from], windows[edge.to]);
              const to = getAnchor(windows[edge.to], windows[edge.from]);
              const pulse = midpoint(from, to);
              return (
                <g key={`${edge.from}-${edge.to}-${edge.label}`}>
                  <path
                    className={cx(
                      "simulation-arrow",
                      pulseEdge === index && "pulse"
                    )}
                    d={buildPath(from, to)}
                    markerEnd="url(#sim-arrow-active)"
                  />
                  <text
                    x={pulse.x}
                    y={pulse.y - 10}
                    textAnchor="middle"
                    className={cx("simulation-edge-label")}
                  >
                    {edge.label}
                  </text>
                  {pulseEdge === index && (
                    <circle
                      className={cx("simulation-flow-dot")}
                      cx={pulse.x}
                      cy={pulse.y}
                      r="7"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {windowOrder.map(id => {
            const win = windows[id];
            return (
              <section
                key={id}
                className={cx(
                  "simulation-window",
                  `simulation-window-${id}`,
                  activeWindow === id && "active",
                  inactiveWindows.has(id) && "inactive"
                )}
                style={{
                  transform: `translate(${win.x}px, ${win.y}px)`,
                  width: win.width,
                  height: win.height,
                  zIndex: zIndexById[id],
                }}
                onPointerDown={() => bringToFront(id)}
              >
                <div
                  className={cx("simulation-window-header")}
                  onPointerDown={event => startDrag(event, id)}
                >
                  <span
                    className={cx("sim-role-icon", `sim-role-icon-${id}`)}
                    aria-hidden="true"
                  >
                    <span />
                  </span>
                  <div>
                    <strong>{windowTitles[id]}</strong>
                    <small>{win.caption}</small>
                  </div>
                </div>
                {renderWindowBody(id)}
                <button
                  className={cx("simulation-resize-handle")}
                  aria-label="Resize window"
                  onPointerDown={event => startResize(event, id)}
                />
              </section>
            );
          })}
        </main>
      </div>
    </>
  );
};
