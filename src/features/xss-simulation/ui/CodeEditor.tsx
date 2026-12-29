"use client";

import dynamic from "next/dynamic";
import { html } from "@codemirror/lang-html";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import type { Extension } from "@codemirror/state";
import styles from "./XssSimulationBoard.module.css";

/**
 * CodeMirror 6 의 react 바인딩은 내부적으로 ResizeObserver / DOM 측정에 의존하므로
 * Next.js SSR 단계에서 그대로 import 하면 hydration mismatch 가 난다.
 * dynamic import + ssr:false 로 client 에서만 마운트시킨다.
 */
const ReactCodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => <div className={styles["sim-code-editor-loading"]}>…</div>,
});

export type CodeEditorLanguage = "html" | "javascript";

interface ICodeEditorProps {
  value: string;
  language: CodeEditorLanguage;
  onChange?: (next: string) => void;
  readOnly?: boolean;
  /**
   * 라인 wrap 켜기. payload/HTML 출력처럼 가로로 긴 라인이 자주 나오는 영역에 쓴다.
   */
  wrap?: boolean;
  /** 최소 높이를 강제. flex 컨테이너 안에서 자랄 때 0이 되지 않게. */
  minHeight?: string;
  className?: string;
  ariaLabel?: string;
}

const languageExtensions: Record<CodeEditorLanguage, () => Extension> = {
  html: () => html({ matchClosingTags: false, autoCloseTags: false }),
  javascript: () => javascript({ jsx: false, typescript: false }),
};

export const CodeEditor = ({
  value,
  language,
  onChange,
  readOnly = false,
  wrap = true,
  minHeight = "0",
  className,
  ariaLabel,
}: ICodeEditorProps) => {
  const extensions: Extension[] = [languageExtensions[language]()];
  if (wrap) extensions.push(EditorView.lineWrapping);

  return (
    <div className={className}>
      <ReactCodeMirror
        value={value}
        height="100%"
        width="100%"
        minHeight={minHeight}
        theme={oneDark}
        readOnly={readOnly}
        editable={!readOnly}
        extensions={extensions}
        basicSetup={{
          lineNumbers: true,
          foldGutter: false,
          highlightActiveLine: !readOnly,
          highlightActiveLineGutter: !readOnly,
          autocompletion: false,
          searchKeymap: false,
        }}
        onChange={onChange}
        aria-label={ariaLabel}
        className={styles["sim-code-mirror"]}
      />
    </div>
  );
};
