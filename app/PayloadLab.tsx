"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import type { IPayloadExample } from "@/lib/scenarios";
import { Log, useLog } from "@/app/Log";
import { DEFAULT_LOCALE, type Locale, LOCALES } from "@/i18n/types";
import { copyText } from "@/lib/clientClipboard";

interface IPayloadLabProps {
  payloads: IPayloadExample[];
  previewMode?: "srcdoc" | "innerHTML";
}

const buildSrcDoc = (payload: string, previewLabel: string) => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: system-ui, sans-serif; padding: 16px; color: #111; }
      a, button { font: inherit; }
    </style>
  </head>
  <body>
    <p style="color:#555;font-size:12px">${previewLabel}</p>
    ${payload}
  </body>
</html>`;

const pickLocale = (raw: unknown): Locale =>
  typeof raw === "string" && LOCALES.includes(raw as Locale)
    ? (raw as Locale)
    : DEFAULT_LOCALE;

const TEXT: Record<
  Locale,
  {
    payloadHeading: string;
    payloadLabel: string;
    copied: string;
    copyFailed: string;
    copy: string;
    render: string;
    clearLog: string;
    previewHeading: string;
    previewWarning: string;
    isolatedPreviewLabel: string;
    logHeading: string;
    copiedLog: string;
    copyFailedLog: string;
    srcdocLog: string;
    innerHtmlLog: string;
    pasteTargetTitle: string;
    pasteTargetBody: string;
    resultTitle: string;
    resultBody: string;
  }
> = {
  ko: {
    payloadHeading: "페이로드",
    payloadLabel: "복사할 payload",
    copied: "복사됨!",
    copyFailed: "복사 실패",
    copy: "페이로드 복사",
    render: "격리 미리보기 실행",
    clearLog: "로그 초기화",
    previewHeading: "미리보기",
    previewWarning:
      "미리보기는 학습용으로 의도적으로 unsafe 렌더링을 수행합니다. 실제 서비스에서는 이 payload 가 텍스트로 이스케이프되거나 제거되어야 합니다.",
    isolatedPreviewLabel: "격리 미리보기",
    logHeading: "로그",
    copiedLog: "payload copied",
    copyFailedLog: "payload copy failed",
    srcdocLog: "isolated iframe preview rendered",
    innerHtmlLog: "dangerouslySetInnerHTML preview rendered",
    pasteTargetTitle: "붙여넣을 곳",
    pasteTargetBody:
      "본인이 권한을 가진 dev/staging의 에디터, 댓글, 프로필 또는 HTML 렌더링 입력란",
    resultTitle: "판정 기준",
    resultBody:
      "실행되면 위험 신호입니다. 코드가 텍스트로 표시되거나 위험 요소가 제거되어야 기대한 방어 결과입니다.",
  },
  en: {
    payloadHeading: "Payload",
    payloadLabel: "Payload to copy",
    copied: "Copied!",
    copyFailed: "Copy failed",
    copy: "Copy payload",
    render: "Run isolated preview",
    clearLog: "Clear log",
    previewHeading: "Preview",
    previewWarning:
      "The preview intentionally performs unsafe rendering for learning. In a real service, this payload should be escaped as text or removed.",
    isolatedPreviewLabel: "isolated preview",
    logHeading: "Log",
    copiedLog: "payload copied",
    copyFailedLog: "payload copy failed",
    srcdocLog: "isolated iframe preview rendered",
    innerHtmlLog: "dangerouslySetInnerHTML preview rendered",
    pasteTargetTitle: "Paste into",
    pasteTargetBody:
      "An editor, comment, profile, or HTML-rendering input in a dev/staging surface you are authorized to test",
    resultTitle: "Result rule",
    resultBody:
      "Execution is a warning sign. Expected defenses render the code as text or remove the executable parts.",
  },
  ja: {
    payloadHeading: "Payload",
    payloadLabel: "コピーする payload",
    copied: "コピー済み!",
    copyFailed: "コピー失敗",
    copy: "Payload をコピー",
    render: "隔離プレビューを実行",
    clearLog: "ログをクリア",
    previewHeading: "プレビュー",
    previewWarning:
      "このプレビューは学習用に意図的に unsafe rendering を行います。実サービスでは payload はテキストとしてエスケープされるか除去されるべきです。",
    isolatedPreviewLabel: "隔離プレビュー",
    logHeading: "ログ",
    copiedLog: "payload をコピーしました",
    copyFailedLog: "payload をコピーできませんでした",
    srcdocLog: "隔離 iframe preview を描画しました",
    innerHtmlLog: "dangerouslySetInnerHTML preview を描画しました",
    pasteTargetTitle: "貼り付け先",
    pasteTargetBody:
      "テスト権限のある dev / staging のエディタ、コメント、プロフィール、HTML 描画入力欄",
    resultTitle: "判定基準",
    resultBody:
      "実行されれば危険信号です。コードが文字列として表示されるか、実行可能部分が除去されるのが期待する防御結果です。",
  },
  zh: {
    payloadHeading: "Payload",
    payloadLabel: "要复制的 payload",
    copied: "已复制!",
    copyFailed: "复制失败",
    copy: "复制 payload",
    render: "运行隔离预览",
    clearLog: "清空日志",
    previewHeading: "预览",
    previewWarning:
      "此预览为了学习目的故意执行 unsafe rendering。真实服务中，该 payload 应被转义为文本或移除。",
    isolatedPreviewLabel: "隔离预览",
    logHeading: "日志",
    copiedLog: "payload 已复制",
    copyFailedLog: "payload 复制失败",
    srcdocLog: "隔离 iframe 预览已渲染",
    innerHtmlLog: "dangerouslySetInnerHTML 预览已渲染",
    pasteTargetTitle: "粘贴位置",
    pasteTargetBody:
      "您获准测试的 dev / staging 编辑器、评论、个人资料或 HTML 渲染输入框",
    resultTitle: "判断标准",
    resultBody:
      "若执行则为风险信号。预期防护应将代码显示为文本，或移除可执行部分。",
  },
};

export const PayloadLab = ({
  payloads,
  previewMode = "srcdoc",
}: IPayloadLabProps) => {
  const params = useParams<{ locale?: string }>();
  const t = TEXT[pickLocale(params?.locale)];
  const { lines, push, clear } = useLog();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [customPayload, setCustomPayload] = useState(payloads[0]?.value ?? "");
  const [previewPayload, setPreviewPayload] = useState("");
  const [renderKey, setRenderKey] = useState(0);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );

  const selected = payloads[selectedIdx];
  const srcDoc = useMemo(
    () => buildSrcDoc(previewPayload, t.isolatedPreviewLabel),
    [previewPayload, t.isolatedPreviewLabel]
  );

  const selectPayload = (idx: number) => {
    setSelectedIdx(idx);
    setCustomPayload(payloads[idx]?.value ?? "");
  };

  const copy = async () => {
    const copied = await copyText(customPayload);
    setCopyState(copied ? "copied" : "failed");
    push(copied ? t.copiedLog : t.copyFailedLog);
    window.setTimeout(() => setCopyState("idle"), 1800);
  };

  const copyLabel =
    copyState === "copied"
      ? t.copied
      : copyState === "failed"
      ? t.copyFailed
      : t.copy;

  const render = () => {
    setPreviewPayload(customPayload);
    setRenderKey(v => v + 1);
    push(previewMode === "srcdoc" ? t.srcdocLog : t.innerHtmlLog);
  };

  return (
    <>
      <h2>{t.payloadHeading}</h2>
      <div className="card">
        <strong>{t.payloadLabel}</strong>
        <div className="actions">
          {payloads.map((payload, idx) => (
            <button
              key={payload.label}
              onClick={() => selectPayload(idx)}
              style={
                selectedIdx === idx
                  ? { borderColor: "var(--accent)", color: "var(--accent)" }
                  : undefined
              }
            >
              {payload.label}
            </button>
          ))}
        </div>
        {selected?.note && (
          <p style={{ color: "var(--text-dim)", margin: "6px 0" }}>
            {selected.note}
          </p>
        )}
        <textarea
          className="payload-editor"
          value={customPayload}
          onChange={e => setCustomPayload(e.target.value)}
          spellCheck={false}
        />
        <div className="actions">
          <button onClick={copy} aria-live="polite">
            {copyLabel}
          </button>
          <button className="danger" onClick={render}>
            {t.render}
          </button>
          <button onClick={clear}>{t.clearLog}</button>
        </div>
        <div className="test-brief">
          <div>
            <strong>{t.pasteTargetTitle}</strong>
            <p>{t.pasteTargetBody}</p>
          </div>
          <div>
            <strong>{t.resultTitle}</strong>
            <p>{t.resultBody}</p>
          </div>
        </div>
      </div>

      <h2>{t.previewHeading}</h2>
      <div className="callout danger">{t.previewWarning}</div>
      {previewMode === "srcdoc" ? (
        <iframe
          key={renderKey}
          title="isolated payload preview"
          sandbox="allow-scripts allow-modals allow-forms"
          srcDoc={srcDoc}
          width="100%"
          height="220"
          className="payload-frame"
        />
      ) : (
        <div
          key={renderKey}
          className="payload-preview"
          dangerouslySetInnerHTML={{ __html: previewPayload }}
        />
      )}

      <h2>{t.logHeading}</h2>
      <Log lines={lines} />
    </>
  );
};
