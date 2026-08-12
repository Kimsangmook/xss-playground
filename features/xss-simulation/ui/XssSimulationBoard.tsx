"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/types";
import { copyText } from "@/lib/clientClipboard";
import styles from "./XssSimulationBoard.module.css";
import { CodeEditor } from "./CodeEditor";

/**
 * 데스크탑 4-pane 캔버스 vs 모바일 탭 layout 분기점.
 *
 * 양쪽 layout 을 항상 SSR 마크업으로 렌더하고 CSS @media 로 viewport 별로 한쪽만 보여준다
 * (allen-web 의 Mobile / TabletDesktop styled.div 와 동일 패턴 — display:none 토글 기반).
 * 이렇게 하면 모바일에서 페이지 진입 시 데스크탑 layout 이 깜빡 보이는 hydration flash 가 없다.
 *
 * 다만 sandbox iframe 만은 두 layout 에 동시에 마운트되면 페이로드(alert / postMessage) 가
 * 두 번 실행되므로, 활성 layout 측에서만 마운트되도록 isMobile JS 상태로 분기한다.
 * 그 외 본문(CodeMirror 등) 은 두 곳에 마운트되어도 사이드이펙트가 없어 그대로 둔다.
 */
const SIMULATOR_MIN_WIDTH = 1366;

import type {
  FilterMode,
  IFlowToggles,
  IPayloadPreset,
  ISimWindow,
  PayloadEffect,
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
import { PAYLOAD_PRESETS } from "../model/payloadPresets";
import {
  buildPath,
  getAnchor,
  getFlowEdges,
  getInactiveWindows,
  midpoint,
} from "../lib/flow";
import {
  absolutizeEmbedUrls,
  buildPreviewDocument,
  buildRenderCode,
  buildStandaloneTestDocument,
  escapeHtml,
  inferPayloadEffect,
  makeRank,
  renderHtml,
} from "../lib/rendering";

const cx = (...classes: Array<string | false | null | undefined>) =>
  classes
    .filter(Boolean)
    .map(className => styles[className as string] ?? className)
    .join(" ");

const effectLabels: Record<PayloadEffect, Record<Locale, string>> = {
  alert: {
    ko: "alert 실행",
    en: "alert fired",
    ja: "alert 実行",
    zh: "alert 已执行",
  },
  interaction: {
    ko: "사용자 클릭/submit 필요",
    en: "user click or submit required",
    ja: "ユーザーの click/submit が必要",
    zh: "需要用户 click/submit",
  },
  message: {
    ko: "postMessage 전송",
    en: "postMessage sent",
    ja: "postMessage 送信",
    zh: "postMessage 已发送",
  },
  navigation: {
    ko: "top navigation 시도",
    en: "top navigation attempted",
    ja: "top navigation 試行",
    zh: "已尝试 top navigation",
  },
  form: {
    ko: "form submit 시도",
    en: "form submit attempted",
    ja: "form submit 試行",
    zh: "已尝试 form submit",
  },
  network: {
    ko: "네트워크 요청 시도",
    en: "network request attempted",
    ja: "network request 試行",
    zh: "已尝试网络请求",
  },
  phishing: {
    ko: "피싱 UI 렌더",
    en: "phishing UI rendered",
    ja: "phishing UI 表示",
    zh: "已渲染钓鱼 UI",
  },
  probe: {
    ko: "권한/토큰 probe 시도",
    en: "probe attempted",
    ja: "probe 試行",
    zh: "已尝试 probe",
  },
  delayed: {
    ko: "지연/체인 흐름 준비",
    en: "delayed chain staged",
    ja: "遅延/chain 準備",
    zh: "已准备延迟/链式流程",
  },
  iframe: {
    ko: "iframe 문서 로드",
    en: "iframe document loaded",
    ja: "iframe document 読み込み",
    zh: "iframe 文档已加载",
  },
};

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
  /**
   * Submit 버튼을 눌러야 draft payload 가 흐름으로 commit 된다.
   * dbValue / serverOutput / clientHtml 등 모든 derived 값은 committedPayload 기준으로 계산.
   * 초기에는 빈 문자열이라 db/server/client 창이 비어있다가 첫 Submit 후부터 흘러간다.
   */
  const [committedPayload, setCommittedPayload] = useState("");
  // 같은 페이로드를 다시 Submit 했을 때도 sandbox iframe 이 재마운트되어 효과가
  // 다시 발생하도록, submit 마다 증가시키는 nonce.
  const [submitNonce, setSubmitNonce] = useState(0);
  /**
   * 흐름 화살표 pulse 와 동기되어, routeEdges 의 몇 번째까지 통과했는지 추적.
   * flowStage === 0  : attacker 만 도달 (DB/server/client 아직 비어있음)
   * flowStage === N  : routeEdges[0..N-1] 의 to 윈도우까지 채워짐
   */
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
  const [lastEvent, setLastEvent] = useState(t.idle);
  const [copyFeedback, setCopyFeedback] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  /**
   * 모바일 전용: payload deck + render composer 를 묶은 sheet drawer 열림 여부.
   * 데스크탑 isSidebarOpen 과 의미가 달라서 별도 state.
   */
  const [isMobileSheetOpen, setIsMobileSheetOpen] = useState(false);
  const timersRef = useRef<number[]>([]);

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

  // 과거에는 viewport 변경 시 activeWindow 를 강제 reset 했지만, CSS 미디어 쿼리로
  // 두 layout 을 토글하는 새 구조에서는 첫 paint 가 흔들리지 않게 그대로 둔다.
  // startFlow 시점에만 모바일에서 attacker 로 reset 한다.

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

  /**
   * 모바일에서 Submit 흐름이 진행되면 pulse 중인 edge 의 도착지(=to) 탭으로
   * 자동 전환된다. 데스크탑은 4 보드가 한 화면에 깔려있으므로 굳이 전환 안 함.
   */
  useEffect(() => {
    if (!isMobile) return;
    if (pulseEdge === null) return;
    const edge = routeEdges[pulseEdge];
    if (edge) setActiveWindow(edge.to);
  }, [isMobile, pulseEdge, routeEdges]);

  // 모든 흐름은 committedPayload(=Submit 시점 스냅샷)에서만 derive.
  // payload(=draft)는 attacker textarea 표시 용도로만 쓰인다.
  const dbValue = toggles.dbSave && dbArrived ? committedPayload : "";
  const renderInput = toggles.dbSave ? dbValue : committedPayload;
  const serverOutput =
    toggles.serverRender && serverArrived
      ? renderHtml(renderInput, renderContext, filterMode)
      : "";
  const clientSource = toggles.serverRender
    ? serverOutput
    : toggles.dbSave
    ? dbValue
    : committedPayload;
  const clientHtml = clientArrived
    ? toggles.unsafeSink
      ? clientSource
      : escapeHtml(clientSource)
    : "";
  const inferredEffect = useMemo(
    () => inferPayloadEffect(clientHtml, toggles.unsafeSink),
    [clientHtml, toggles.unsafeSink]
  );
  const resultEffect = inferredEffect;
  const attackDetected = resultEffect !== null;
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

  const startFlow = useCallback(() => {
    // Submit 시점에 draft → committed 로 commit. 단 derived 값들은 flowStage 가
    // 증가하면서 단계적으로 reveal 된다 (DB/server/client 가 동시에 채워지지 않게).
    setCommittedPayload(payload);
    setSubmitNonce(n => n + 1);
    setFlowStage(0);
    // 모바일은 흐름 시작 시점에 attacker 탭으로 되돌아간 뒤 단계별 자동 전환.
    if (isMobile) setActiveWindow("attacker");

    // 결과 effect 라벨은 새 payload 기준으로 inline 재계산해서 setTimeout closure 에 고정.
    const newDbValue = toggles.dbSave ? payload : "";
    const newRenderInput = toggles.dbSave ? newDbValue : payload;
    const newServerOutput = toggles.serverRender
      ? renderHtml(newRenderInput, renderContext, filterMode)
      : newRenderInput;
    const newClientSource = toggles.serverRender
      ? newServerOutput
      : toggles.dbSave
      ? newDbValue
      : payload;
    const newClientHtml = toggles.unsafeSink
      ? newClientSource
      : escapeHtml(newClientSource);
    const newEffect = inferPayloadEffect(newClientHtml, toggles.unsafeSink);

    clearTimers();
    setLastEvent(t.activePath);
    setPulseEdge(null);

    // 데스크탑은 4 보드가 한 화면에 있어 빠른 pulse(560ms) 가 자연스럽지만,
    // 모바일은 탭이 한 번에 하나만 보이므로 어떤 단계에서 어디로 전환됐는지
    // 인지할 시간이 필요. 단계당 텀을 늘려 흐름을 "조금 느리게" 보여준다.
    const STEP_MS = isMobile ? 1100 : 560;

    routeEdges.forEach((_, index) => {
      // edge index pulse 시작 — 화살표 발광
      const pulseTimer = window.setTimeout(() => {
        setPulseEdge(index);
      }, index * STEP_MS);
      // edge index 도달 완료 — to 윈도우에 데이터 reveal
      const arriveTimer = window.setTimeout(() => {
        setFlowStage(index + 1);
      }, (index + 1) * STEP_MS);
      timersRef.current.push(pulseTimer, arriveTimer);
    });

    const doneTimer = window.setTimeout(() => {
      setPulseEdge(null);
      if (newEffect) {
        const resultLabel =
          activePreset?.effect === newEffect
            ? activePreset.result[locale]
            : effectLabels[newEffect][locale];
        setLastEvent(resultLabel);
        // 강제 alert 호출 금지: 진짜 페이로드가 sandbox iframe 안에서 alert 을 띄운다.
      } else {
        setLastEvent(t.safeRender);
      }
    }, Math.max(1, routeEdges.length) * STEP_MS + 260);
    timersRef.current.push(doneTimer);
  }, [
    activePreset,
    clearTimers,
    filterMode,
    isMobile,
    locale,
    payload,
    renderContext,
    routeEdges,
    t.activePath,
    t.safeRender,
    toggles,
  ]);

  const applyPayloadPreset = useCallback(
    (preset: IPayloadPreset) => {
      // 프리셋 클릭/단축키: textarea·toggles·context·filter 만 prefill.
      // 흐름은 사용자가 Submit 버튼을 직접 눌러야 시작 (db/server/client 보드에 반영됨).
      setActivePreset(preset);
      setPayload(absolutizeEmbedUrls(preset.payload, window.location.origin));
      setToggles(preset.toggles);
      setRenderContext(preset.context);
      setFilterMode(preset.filter);
      // 새 페이로드 prefill 시 기존 흐름 잔존을 비워, 시도 누를 때 다시 흘러가게 한다.
      clearTimers();
      setPulseEdge(null);
      setFlowStage(0);
      setCommittedPayload("");
      setLastEvent(t.idle);
    },
    [clearTimers, t.idle]
  );

  // 단축키 글로벌 리스너는 의도적으로 제거됨.
  // CodeMirror 의 cm-editor 는 textarea 가 아니라 contenteditable 라서 기존 가드
  // (INPUT/TEXTAREA/SELECT 만 무시) 를 빠져나가, 페이로드 편집 중 1·2·q 같은 평문 입력이
  // 프리셋 prefill 을 트리거하는 문제가 있었음. 페이로드 덱은 클릭/탭으로만 동작시킨다.
  // (PAYLOAD_PRESETS 의 hotkey 필드는 React key 식별 용도로 유지)

  useEffect(() => clearTimers, [clearTimers]);

  // sandbox iframe(srcDoc) 내부에서 보낸 effect 알림을 수신해 lastEvent 에 반영.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as {
        __xssSim?: boolean;
        kind?: string;
        detail?: unknown;
      } | null;
      if (!data || !data.__xssSim || !data.kind) return;
      const detailText =
        typeof data.detail === "string"
          ? data.detail
          : data.detail
          ? JSON.stringify(data.detail).slice(0, 80)
          : "";
      setLastEvent(
        `victim · ${data.kind}${detailText ? ` :: ${detailText}` : ""}`
      );
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const resetLayout = () => {
    clearTimers();
    setWindows(initialWindows());
    rankSeedRef.current = 5;
    setActiveWindow("client");
    setPulseEdge(null);
    setFlowStage(0);
    setCommittedPayload("");
    setLastEvent(t.idle);
  };

  const updateToggle = (key: keyof IFlowToggles) => {
    setToggles(current => ({ ...current, [key]: !current[key] }));
  };

  const goBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = `/${locale}`;
  };

  const copySimulatorValue = async (kind: "payload" | "testPage") => {
    const value =
      kind === "payload"
        ? payload
        : buildStandaloneTestDocument(payload, t.testPageTitle);
    const copied = await copyText(value);
    setCopyFeedback(copied ? t.copied : t.copyFailed);
    window.setTimeout(() => setCopyFeedback(""), 1800);
  };

  /**
   * @param id 어떤 윈도우 본문을 그릴지
   * @param isLayoutActive 호출 측 layout 이 현재 viewport 에서 active 인지.
   *   sandbox iframe 처럼 사이드이펙트 있는 콘텐츠는 active layout 일 때만 마운트한다.
   */
  const renderWindowBody = (id: WindowId, isLayoutActive: boolean) => {
    if (id === "attacker") {
      return (
        <div className={cx("sim-panel-body", "sim-attacker-body")}>
          <div className={cx("sim-field-label")}>{t.rawPayload}</div>
          <CodeEditor
            className={cx("sim-payload-editor")}
            value={payload}
            language="html"
            onChange={next => {
              setActivePreset(null);
              setPayload(next);
            }}
            ariaLabel={t.rawPayload}
          />
          <div className={cx("sim-copy-actions")}>
            <button onClick={() => copySimulatorValue("payload")}>
              {t.copyPayload}
            </button>
            <button onClick={() => copySimulatorValue("testPage")}>
              {t.copyTestPage}
            </button>
            {copyFeedback && (
              <span className={cx("sim-copy-feedback")} aria-live="polite">
                {copyFeedback}
              </span>
            )}
          </div>
          <button className={cx("sim-submit-button")} onClick={startFlow}>
            {t.submit}
          </button>
          <div className={cx("sim-mini-status")}>
            {routeEdges.map(edge => (
              <span key={`${edge.from}-${edge.to}`}>{edge.label}</span>
            ))}
          </div>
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

    // 클라이언트 패널은 xss.haozi.me 의 i-browser 스타일로 단순화한다.
    // 브라우저 chrome(점 3개 + URL 바) + 본문 iframe(취약 sink 일 때 sandbox srcDoc 렌더,
    // 안전 모드일 때는 escape 된 텍스트만 표시).
    const previewOrigin =
      typeof window === "undefined" ? "" : window.location.origin;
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
                value="https://victim.example/view"
                readOnly
                aria-label="address bar"
              />
            </div>
          </div>
          <div
            className={cx(
              "i-browser-bd",
              attackDetected && "i-browser-bd-danger"
            )}
          >
            {!clientArrived || !isLayoutActive ? (
              <div className={cx("i-browser-empty")}>
                {/*
                 * 흐름이 client 까지 아직 도달하지 않았거나, 이 layout 이 현재 viewport 에서
                 * 비활성이면 placeholder. iframe 마운트를 비활성 layout 에서 막아 페이로드가
                 * 두 곳에서 동시에 실행되는 것을 방지한다.
                 */}
                {committedPayload ? t.activePath : t.idle}
              </div>
            ) : toggles.unsafeSink ? (
              // 취약 sink: sandbox iframe srcDoc 으로 진짜 렌더링.
              // allow-same-origin 을 포함시켜야 sandbox 내부에서 /embed/* 페이지를
              // 다시 임베드할 때 frame-ancestors 가 same origin 으로 매칭된다.
              <iframe
                // submitNonce 를 key 에 포함해 같은 페이로드를 다시 Submit 해도
                // iframe 이 재마운트되며 alert/effect 가 다시 발생한다.
                key={`${submitNonce}:${clientHtml}`}
                name="sandbox"
                className={cx("i-browser-iframe")}
                title="vulnerable sink preview"
                // allow-top-navigation: top.location / window.location 같은 페이지 이동
                //   페이로드가 실제로 동작하도록 허용. 시뮬레이터 자체가 redirect 되는
                //   리스크가 있지만, 이 페이지의 목적상 effect 시연이 우선.
                // allow-same-origin: nested /embed/* 임베드를 frame-ancestors 'self' 로
                //   매칭시키기 위해 필요.
                sandbox="allow-same-origin allow-scripts allow-modals allow-popups allow-popups-to-escape-sandbox allow-forms allow-top-navigation allow-downloads"
                srcDoc={buildPreviewDocument(clientHtml, previewOrigin)}
                referrerPolicy="no-referrer"
              />
            ) : (
              <pre className={cx("i-browser-text")}>{clientHtml}</pre>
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
            onClick={() => setIsMobileSheetOpen(true)}
            aria-label={t.payloadDeck}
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

        <div
          className={cx(
            "sim-mobile-event",
            attackDetected && "sim-mobile-event-danger"
          )}
        >
          <span>{t.lastEvent}</span>
          <strong>{lastEvent}</strong>
        </div>

        <div className={cx("sim-mobile-guide")}>{t.guide}</div>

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
            {renderWindowBody(activeWindow, isMobile)}
          </div>
        </main>

        {/* sheet drawer: payload deck + render composer 통합. 모바일에서 단축키 대신 사용 */}
        <div
          className={cx(
            "sim-mobile-sheet",
            isMobileSheetOpen && "sim-mobile-sheet-open"
          )}
          aria-hidden={!isMobileSheetOpen}
        >
          <div
            className={cx("sim-mobile-sheet-backdrop")}
            onClick={() => setIsMobileSheetOpen(false)}
          />
          <aside className={cx("sim-mobile-sheet-panel")}>
            <header className={cx("sim-mobile-sheet-header")}>
              <strong>{t.payloadDeck}</strong>
              <button
                onClick={() => setIsMobileSheetOpen(false)}
                aria-label={t.close}
              >
                ×
              </button>
            </header>

            <section className={cx("sim-mobile-sheet-section")}>
              <div className={cx("floating-panel-title")}>{t.payloadDeck}</div>
              {PAYLOAD_PRESETS.map(preset => (
                <button
                  key={preset.hotkey}
                  className={cx(
                    "payload-gear-button",
                    activePreset?.hotkey === preset.hotkey && "active"
                  )}
                  onClick={() => {
                    applyPayloadPreset(preset);
                    setIsMobileSheetOpen(false);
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
                      onClick={() => setToggles(preset.toggles)}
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
                    onClick={() => updateToggle(key)}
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
                        onClick={() => setRenderContext(context)}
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
                      onClick={() => setFilterMode(mode)}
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
          </aside>
        </div>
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
            <span
              className={cx("simulation-event", attackDetected && "danger")}
            >
              {t.lastEvent}: {lastEvent}
            </span>
            <button onClick={resetLayout}>{t.reset}</button>
          </div>
        </header>

        <div className={cx("simulation-guide")}>
          <span>{t.guide}</span>
          <strong>{t.resultRule}</strong>
        </div>

        <aside className={cx("payload-gear-panel")} aria-label={t.payloadDeck}>
          <div className={cx("floating-panel-title")}>{t.payloadDeck}</div>
          {PAYLOAD_PRESETS.map(preset => (
            <button
              key={preset.hotkey}
              className={cx(
                "payload-gear-button",
                activePreset?.hotkey === preset.hotkey && "active"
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
                  onClick={() => setToggles(preset.toggles)}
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
                onClick={() => updateToggle(key)}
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
                    onClick={() => setRenderContext(context)}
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
                  onClick={() => setFilterMode(mode)}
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
                <path d="M 0 0 L 12 6 L 0 12 z" />
              </marker>
              <marker
                id="sim-arrow-muted"
                markerWidth="12"
                markerHeight="12"
                refX="10"
                refY="6"
                orient="auto"
              >
                <path d="M 0 0 L 12 6 L 0 12 z" />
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
                      "active",
                      pulseEdge === index && "pulse"
                    )}
                    d={buildPath(from, to)}
                    markerEnd="url(#sim-arrow-active)"
                  />
                  <text
                    x={pulse.x}
                    y={pulse.y - 10}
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
                {renderWindowBody(id, !isMobile)}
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
