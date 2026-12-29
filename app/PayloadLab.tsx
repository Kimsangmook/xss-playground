"use client";

import { useState } from "react";
import { useParams, usePathname } from "next/navigation";
import type { IPayloadExample } from "@/lib/scenarios";
import { DEFAULT_LOCALE, type Locale, LOCALES } from "@/i18n/types";
import { escapeHtml } from "@/features/xss-simulation/lib/rendering";

interface IPayloadLabProps {
  payloads: IPayloadExample[];
  previewMode?: "srcdoc" | "innerHTML";
}

const DEFAULT_SAMPLE = "<strong>Sample text</strong>";
const TEXT_SAMPLE = 'A < B & "C"';

const SCENARIO_SAMPLES: Record<string, string> = {
  "blind-xss-workflow": '<p data-review-status="pending">Review note</p>',
  "css-context-injection": ".profile-card { color: #334155; }",
  "data-url-wrapper": "data:text/plain,Sample%20text",
  "dom-innerhtml-sink": "<span>Sample text</span>",
  "encoded-protocol-bypass": "https://example.invalid/help%20page",
  "event-handler-attribute":
    '<button type="button" data-action="preview">Preview</button>',
  "file-upload-preview-xss":
    '<article data-file="sample.txt">File preview</article>',
  "javascript-url": '<a href="#sample-section">Sample section</a>',
  "js-context-breakout": 'const title = "A < B & C";',
  "markdown-link-xss": "[Sample section](#sample-section)",
  "profile-rendering-xss": '<p class="profile-bio">Sample bio</p>',
  "script-tag-injection":
    '<script type="application/json">{"title":"Sample"}</script>',
  "svg-onload":
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /></svg>',
};

const TEXT = {
  ko: {
    title: "입력 미리보기",
    input: "예시 입력",
    scenarioSample: "시나리오 예시",
    textSample: "특수문자 예시",
    sampleNote: "시나리오에 맞춘 코드의 모양을 텍스트로 비교합니다.",
    preview: "텍스트 미리보기",
    reset: "초기화",
    completed: "미리보기를 갱신했습니다.",
    observed: "실제 표시 결과",
    defense: "HTML 텍스트 위치에 맞춘 이스케이프 결과",
    scope:
      "이 화면은 입력을 텍스트로 표시합니다. 코드 실행이나 외부 요청은 발생하지 않습니다.",
    documentParsing:
      "HTML 문서를 파싱할 때는 문서에 포함된 스크립트가 브라우저 정책에 따라 실행될 수 있습니다.",
    fragmentParsing:
      "innerHTML은 입력을 HTML 조각으로 파싱합니다. 삽입된 스크립트 요소는 실행되지 않지만, 다른 HTML 기능에서 위험이 생길 수 있습니다.",
    guidance:
      "일반 텍스트를 표시하려면 textContent 또는 프레임워크의 텍스트 바인딩을 사용하세요.",
  },
  en: {
    title: "Input preview",
    input: "Example input",
    scenarioSample: "Scenario sample",
    textSample: "Special characters",
    sampleNote: "Compare the scenario’s input format as text.",
    preview: "Preview as text",
    reset: "Reset",
    completed: "Preview updated.",
    observed: "Displayed text",
    defense: "Escaped output for an HTML text context",
    scope:
      "This page displays input as text. It makes no external requests and executes no input.",
    documentParsing:
      "When a browser parses an HTML document, script elements in the document may run, subject to browser policy.",
    fragmentParsing:
      "innerHTML parses input as an HTML fragment. Script elements inserted this way do not run, though other HTML features can still introduce risk.",
    guidance:
      "To display plain text, use textContent or your framework’s text bindings.",
  },
  ja: {
    title: "入力プレビュー",
    input: "入力例",
    scenarioSample: "シナリオ例",
    textSample: "特殊文字の例",
    sampleNote: "シナリオに合わせた入力形式をテキストで確認します。",
    preview: "テキストでプレビュー",
    reset: "リセット",
    completed: "プレビューを更新しました。",
    observed: "実際のテキスト表示",
    defense: "HTML のテキスト位置向けにエスケープした出力",
    scope:
      "この画面は入力をテキストで表示します。入力の実行や外部へのリクエストは行いません。",
    documentParsing:
      "HTML 文書の解析時、文書内のスクリプト要素はブラウザーのポリシーに応じて実行されることがあります。",
    fragmentParsing:
      "innerHTML は入力を HTML の断片として解析します。この方法で挿入されたスクリプト要素は実行されませんが、他の HTML 機能によって危険が生じる場合があります。",
    guidance:
      "プレーンテキストの表示には textContent またはフレームワークのテキストバインディングを使います。",
  },
  zh: {
    title: "输入预览",
    input: "示例输入",
    scenarioSample: "场景示例",
    textSample: "特殊字符示例",
    sampleNote: "以文本比较该场景的输入格式。",
    preview: "以文本预览",
    reset: "重置",
    completed: "预览已更新。",
    observed: "实际显示的文本",
    defense: "针对 HTML 文本上下文转义后的输出",
    scope: "此页面将输入显示为文本。页面不会执行输入或发起外部请求。",
    documentParsing:
      "浏览器解析 HTML 文档时，文档中的脚本元素可能会根据浏览器策略运行。",
    fragmentParsing:
      "innerHTML 将输入解析为 HTML 片段。以此方式插入的脚本元素不会运行，但其他 HTML 功能仍可能引入风险。",
    guidance: "显示纯文本时，请使用 textContent 或框架的文本绑定。",
  },
} satisfies Record<Locale, Record<string, string>>;

export const PayloadLab = ({ previewMode = "srcdoc" }: IPayloadLabProps) => {
  const params = useParams<{ locale?: string }>();
  const pathname = usePathname();
  const locale =
    LOCALES.find(value => value === params?.locale) ?? DEFAULT_LOCALE;
  const t = TEXT[locale];
  const slug = pathname?.split("/").filter(Boolean).pop() ?? "";
  const scenarioSample = SCENARIO_SAMPLES[slug] ?? DEFAULT_SAMPLE;
  const [selectedSample, setSelectedSample] = useState(scenarioSample);
  const [input, setInput] = useState(scenarioSample);
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <>
      <h2>{t.title}</h2>
      <section className="card">
        <p>{t.scope}</p>
        <p>
          {previewMode === "srcdoc" ? t.documentParsing : t.fragmentParsing}
        </p>
        <div className="actions">
          {[
            { label: t.scenarioSample, value: scenarioSample },
            { label: t.textSample, value: TEXT_SAMPLE },
          ].map(sample => (
            <button
              key={sample.label}
              aria-pressed={selectedSample === sample.value}
              onClick={() => {
                setSelectedSample(sample.value);
                setInput(sample.value);
                setPreview(null);
              }}
            >
              {sample.label}
            </button>
          ))}
        </div>
        <p>{t.sampleNote}</p>
        <label>
          {t.input}
          <textarea
            className="payload-editor"
            value={input}
            onChange={event => {
              setInput(event.target.value);
              setPreview(null);
            }}
            spellCheck={false}
          />
        </label>
        <div className="actions">
          <button onClick={() => setPreview(input)}>{t.preview}</button>
          <button
            onClick={() => {
              setInput(selectedSample);
              setPreview(null);
            }}
          >
            {t.reset}
          </button>
          <span role="status">{preview !== null && t.completed}</span>
        </div>
        {preview !== null && (
          <div className="test-brief">
            <div>
              <strong>{t.observed}</strong>
              <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                {preview}
              </pre>
            </div>
            <div>
              <strong>{t.defense}</strong>
              <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                {escapeHtml(preview)}
              </pre>
            </div>
          </div>
        )}
        <p>{t.guidance}</p>
      </section>
    </>
  );
};
