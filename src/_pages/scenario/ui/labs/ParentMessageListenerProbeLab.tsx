"use client";

import { useEffect, useRef, useState } from "react";
import { SCENARIO_I18N } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { formatMessage } from "@/shared/lib";
import { Log, useLog } from "@/shared/ui";

const PAYLOADS: Array<{ label: string; data: unknown }> = [
  { label: "string ping", data: "ping" },
  { label: "iframe-resizer init", data: "[iFrameSizer]getPage:abc" },
  {
    label: "iframe-resizer height",
    data: { type: "iframe-resizer", height: 9999 },
  },
  {
    label: "google ads style",
    data: { googMsgType: "adpnt", adData: "x" },
  },
  {
    label: "youtube iframe API style",
    data: '{"event":"command","func":"playVideo","args":""}',
  },
  {
    label: "auth grant style",
    data: { type: "AUTH_GRANT", token: "FAKE.JWT.xxx", expiresAt: 9999999999 },
  },
  {
    label: "router push",
    data: { type: "ROUTER_PUSH", url: "/admin" },
  },
  {
    label: "toast style",
    data: {
      type: "SHOW_TOAST",
      text: "Your session expired - click here to relogin",
    },
  },
  {
    label: "set theme",
    data: { type: "SET_THEME", value: "<b>xss-playground</b>" },
  },
];

const MAX_REPLIES = 80;

export const ParentMessageListenerProbeLab = () => {
  const { lines, push, clear } = useLog();
  const timers = useRef<number[]>([]);
  const [target, setTarget] = useState("*");
  const [replies, setReplies] = useState<string[]>([]);
  const t = SCENARIO_I18N["parent-message-listener-probe"][useLocale()];

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.source === window) return;
      setReplies(prev =>
        [
          ...prev,
          formatMessage(t.log?.received, {
            origin: e.origin,
            data: JSON.stringify(e.data).slice(0, 200),
          }),
        ].slice(-MAX_REPLIES)
      );
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [t.log?.received]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const clearAll = () => {
    clear();
    setReplies([]);
  };

  const fire = (data: unknown, label: string) => {
    push(formatMessage(t.log?.sending, { label }));
    window.parent.postMessage(data, target as string);
  };

  const fireAll = () => {
    push(formatMessage(t.log?.sentAll, { count: PAYLOADS.length }));
    timers.current = PAYLOADS.map((p, i) =>
      window.setTimeout(() => fire(p.data, p.label), i * 250)
    );
  };

  return (
    <>
      <h2>{t.actionsHeading}</h2>
      <div className="kv">
        <div className="k">{t.text?.targetOriginLabel}</div>
        <div>
          <input value={target} onChange={e => setTarget(e.target.value)} />
        </div>
      </div>
      <div className="actions">
        {PAYLOADS.map((p, i) => (
          <button
            key={i}
            className="danger"
            onClick={() => fire(p.data, p.label)}
          >
            {p.label}
          </button>
        ))}
        <button className="danger" onClick={fireAll}>
          {t.buttons?.fireAll}
        </button>
        <button onClick={clearAll}>{t.buttons?.clearLog}</button>
      </div>
      <Log lines={lines} />

      <h2>{t.text?.repliesHeading}</h2>
      <pre>{replies.length === 0 ? t.text?.noReplies : replies.join("\n")}</pre>
    </>
  );
};
