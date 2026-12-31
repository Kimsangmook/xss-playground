"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/shared/ui";
import { type IShellConfig, RUNNER_SANDBOX, SHELL_PATH } from "../lib/harness";
import { appendEvent, deriveVerdict, parseFrameMessage } from "../lib/protocol";
import type {
  IPageFacts,
  IPagePlan,
  ISimEvent,
  ISimText,
  TEventKind,
  TVerdict,
} from "../model/types";
import styles from "./Simulator.module.css";
import { VerdictIcon } from "./VerdictIcon";

/** 이 시간 동안 iframe이 답하지 않으면 멈춘 것으로 본다. */
const HANG_MS = 4000;
const PING_MS = 1000;
/**
 * 멈춘 iframe을 치운 뒤 브라우저가 그 프로세스를 끝낼 때까지 기다리는 시간.
 * 바로 새 iframe을 만들면 멈춘 프로세스에 다시 들어가 함께 멈춘다.
 */
const RELEASE_MS = 1000;
let releasedAt = 0;

export interface IRun {
  /** 실행마다 다른 이름 */
  key: string;
  plan: IPagePlan;
}

/** 로그 한 줄의 색. 뜻은 옆의 글자가 전한다. */
const EVENT_TONE: Record<TEventKind, "danger" | "ok" | "warn" | "neutral"> = {
  exec: "danger",
  dialog: "danger",
  read: "danger",
  tamper: "danger",
  request: "ok",
  navigate: "ok",
  csp: "ok",
  popup: "ok",
  message: "neutral",
  error: "warn",
  console: "neutral",
};

const VERDICT_TONE: Record<TVerdict, string> = {
  idle: styles.toneNeutral,
  running: styles.toneNeutral,
  executed: styles.toneDanger,
  blocked: styles.toneOk,
  armed: styles.toneWarn,
  text: styles.toneOk,
  inert: styles.toneNeutral,
  hung: styles.toneWarn,
  stopped: styles.toneNeutral,
};

interface ISessionProps {
  text: ISimText;
  run: IRun | null;
  url: string;
}

/** 한 번의 실행. 실행이 바뀌면 통째로 새로 만들어 지난 상태가 남지 않는다. */
const Session = ({ text, run, url }: ISessionProps) => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const logRef = useRef<HTMLOListElement>(null);
  const lastSeen = useRef(0);
  const started = useRef(false);
  const [events, setEvents] = useState<ISimEvent[]>([]);
  const [facts, setFacts] = useState<IPageFacts | null>(null);
  const [status, setStatus] = useState<"running" | "stopped" | "hung">(
    "running"
  );
  const [dismissed, setDismissed] = useState(0);

  const live = run !== null && status === "running";
  const [released, setReleased] = useState(() => Date.now() >= releasedAt);
  const mounted = live && released;
  const key = run?.key;

  useEffect(() => {
    if (released) return;
    const timer = window.setTimeout(
      () => setReleased(true),
      releasedAt - Date.now()
    );
    return () => window.clearTimeout(timer);
  }, [released]);

  useEffect(() => {
    if (!key || !mounted) return;
    started.current = false;

    const onMessage = (event: MessageEvent) => {
      const frame = frameRef.current;
      // 우리가 만든 iframe이 보낸 것만 받는다. 안쪽 코드가 직접 보낸 것은 source가 다르다.
      if (!frame || event.source !== frame.contentWindow) return;
      if (event.origin !== "null") return;
      const message = parseFrameMessage(event.data, key);
      if (!message) return;
      lastSeen.current = Date.now();
      if (message.type === "event") {
        setEvents(current =>
          appendEvent(current, message.kind, message.detail)
        );
      } else if (message.type === "facts") {
        setFacts({ asText: message.asText, armed: message.armed });
      }
    };
    const onVisible = () => {
      lastSeen.current = Date.now();
    };
    const timer = window.setInterval(() => {
      // 가려진 탭은 타이머가 느려져 멈춘 것처럼 보일 수 있다.
      // 바깥 문서를 아직 받는 중이면 멈춘 것이 아니다.
      if (document.hidden || !started.current) return;
      if (Date.now() - lastSeen.current > HANG_MS) {
        releasedAt = Date.now() + RELEASE_MS;
        setStatus("hung");
        return;
      }
      frameRef.current?.contentWindow?.postMessage("ping", "*");
    }, PING_MS);

    window.addEventListener("message", onMessage);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("message", onMessage);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [key, mounted]);

  /** 바깥 문서가 열리면 실행할 문서를 한 번 보낸다. origin이 없어 받는 쪽은 "*"로 적는다. */
  const start = () => {
    if (!run || started.current) return;
    started.current = true;
    lastSeen.current = Date.now();
    const config: IShellConfig = {
      key: run.key,
      html: run.plan.html,
      message: run.plan.message,
      title: text.frameTitle,
    };
    frameRef.current?.contentWindow?.postMessage({ type: "run", config }, "*");
  };

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [events]);

  const observed = deriveVerdict(events, facts);
  const verdict: TVerdict = !run
    ? "idle"
    : status === "hung"
    ? "hung"
    : status === "stopped" && observed === "running"
    ? "stopped"
    : observed;

  const dialogs = events.filter(event => event.kind === "dialog");
  const dialogCount = dialogs.reduce((sum, event) => sum + event.count, 0);
  const dialog = dialogCount > dismissed ? dialogs[dialogs.length - 1] : null;
  const blockedMove = events.find(event => event.kind === "navigate");

  return (
    <>
      <div className={styles.chrome}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <input
          className={styles.address}
          type="text"
          readOnly
          value={url}
          aria-label={text.addressBar}
        />
      </div>

      <div className={`${styles.verdict} ${VERDICT_TONE[verdict]}`}>
        <p role="status" data-testid="verdict" data-verdict={verdict}>
          <VerdictIcon verdict={verdict} />
          <strong>{text.verdicts[verdict]}</strong>
          {/* 실행 전 안내는 아래 빈 화면에 한 번만 적는다. */}
          <span>{verdict === "idle" ? "" : text.verdictDetails[verdict]}</span>
        </p>
        <Button size="sm" disabled={!live} onClick={() => setStatus("stopped")}>
          {text.stop}
        </Button>
      </div>

      <div className={styles.viewport}>
        {mounted ? (
          <iframe
            ref={frameRef}
            className={styles.frame}
            title={text.frameTitle}
            sandbox={RUNNER_SANDBOX}
            referrerPolicy="no-referrer"
            src={SHELL_PATH}
            onLoad={start}
          />
        ) : (
          <p className={styles.placeholder}>
            {verdict === "idle" ? text.verdictDetails.idle : ""}
          </p>
        )}
        {blockedMove && (
          <p className={styles.moveNotice}>
            <strong>{text.navigationBlocked}</strong>
            <code>{blockedMove.detail}</code>
          </p>
        )}
        {dialog && (
          <div
            className={styles.dialog}
            role="group"
            aria-label={text.alertTitle}
          >
            <small>{text.alertTitle}</small>
            <code>{dialog.detail}</code>
            <Button
              size="sm"
              variant="primary"
              onClick={() => setDismissed(dialogCount)}
            >
              {text.alertClose}
            </Button>
          </div>
        )}
      </div>

      <div className={styles.log}>
        <h3>{text.log}</h3>
        <ol ref={logRef} role="log" aria-label={text.log} tabIndex={0}>
          {events.length === 0 && (
            <li className={styles.logEmpty}>{text.logEmpty}</li>
          )}
          {events.map((event, index) => (
            <li key={index} data-kind={event.kind}>
              <span
                className={`${styles.kind} ${
                  styles[`kind-${EVENT_TONE[event.kind]}`]
                }`}
              >
                {text.events[event.kind]}
              </span>
              <code>{event.detail}</code>
              {event.count > 1 && <small>×{event.count}</small>}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
};

interface Props {
  text: ISimText;
  /** 비교할 때 칸 위에 붙는 이름 */
  name: string;
  showName: boolean;
  run: IRun | null;
  /** 실행 전에도 주소창에 보여 줄 주소 */
  url: string;
}

/** 가짜 브라우저 한 칸: 주소창, 결과, 실행 화면, 로그 */
export const ResultPane = ({ text, name, showName, run, url }: Props) => (
  <section className={styles.pane} aria-label={name} data-testid="pane">
    {showName && <h3 className={styles.paneName}>{name}</h3>}
    <Session key={run?.key ?? "idle"} text={text} run={run} url={url} />
  </section>
);
