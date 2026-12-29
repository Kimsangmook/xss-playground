"use client";

import { useEffect, useRef, useState } from "react";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { useEmbedContext } from "./EmbedContext";

export interface IEmbedAction {
  label: string;
  run: (push: (message: string) => void) => void;
}

interface IEmbedShellProps {
  title: string;
  actions: IEmbedAction[];
  children?: React.ReactNode;
}

const TEXT = {
  ko: {
    clear: "로그 지우기",
    empty: "// 로그 없음",
    simulation: "시뮬레이션",
    awaitingClick: "시뮬레이션을 시작하려면 아래 버튼을 누르세요.",
  },
  en: {
    clear: "Clear log",
    empty: "// no logs",
    simulation: "Simulation",
    awaitingClick: "Select an action below to start the simulation.",
  },
  ja: {
    clear: "ログを消去",
    empty: "// ログなし",
    simulation: "シミュレーション",
    awaitingClick: "下のボタンでシミュレーションを開始できます。",
  },
  zh: {
    clear: "清除日志",
    empty: "// 无日志",
    simulation: "模拟",
    awaitingClick: "请选择下方的操作以开始模拟。",
  },
} as const;

export const EmbedShell = ({ title, actions, children }: IEmbedShellProps) => {
  const { slug, locale } = useEmbedContext();
  const localizedTitle =
    (slug && getScenarioI18n(locale, slug)?.title) ?? title;
  const t = TEXT[locale];

  const [lines, setLines] = useState<string[]>([]);
  const [awaitingClick, setAwaitingClick] = useState(false);
  const logRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setAwaitingClick(params.has("auto") || params.has("delay"));
  }, []);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [lines]);

  const push = (msg: string) => {
    const ts = new Date().toISOString().slice(11, 19);
    setLines(previous =>
      [...previous, `[${ts}] [${t.simulation}] ${msg}`].slice(-120)
    );
  };

  return (
    <div className="embed-page">
      <div className="embed-header">
        <strong>{localizedTitle}</strong>
        <span className="embed-badge">{t.simulation}</span>
      </div>

      {awaitingClick && <p>{t.awaitingClick}</p>}

      <div className="embed-actions">
        {actions.map(action => (
          <button
            key={action.label}
            type="button"
            onClick={() => {
              setAwaitingClick(false);
              action.run(push);
            }}
          >
            {action.label}
          </button>
        ))}
        <button type="button" onClick={() => setLines([])}>
          {t.clear}
        </button>
      </div>

      {children && <div className="embed-extra">{children}</div>}

      <pre ref={logRef} className="log embed-log" role="log">
        {lines.length === 0 ? t.empty : lines.join("\n")}
      </pre>
    </div>
  );
};
