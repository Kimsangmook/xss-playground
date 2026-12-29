"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { html } from "@codemirror/lang-html";
import { oneDark } from "@codemirror/theme-one-dark";
import { EditorView } from "@codemirror/view";
import styles from "./Simulator.module.css";

/**
 * CodeMirror는 DOM 크기를 재므로 서버에서 그리면 hydration이 어긋난다.
 * 브라우저에서만 불러온다.
 */
const ReactCodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => <div className={styles.editorLoading}>…</div>,
});

interface Props {
  value: string;
  onChange: (next: string) => void;
  label: string;
}

/** 공격 코드를 적는 칸. Tab은 다음 요소로 넘어가게 둔다. */
export const CodeEditor = ({ value, onChange, label }: Props) => {
  const extensions = useMemo(
    () => [
      html({ matchClosingTags: false, autoCloseTags: false }),
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({ "aria-label": label }),
    ],
    [label]
  );

  return (
    <ReactCodeMirror
      value={value}
      height="100%"
      width="100%"
      theme={oneDark}
      extensions={extensions}
      indentWithTab={false}
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        autocompletion: false,
        searchKeymap: false,
        closeBrackets: false,
      }}
      onChange={onChange}
      className={styles.editor}
    />
  );
};
