"use client";

import { useMemo } from "react";
import { indentLess, indentMore } from "@codemirror/commands";
import { html } from "@codemirror/lang-html";
import { syntaxHighlighting } from "@codemirror/language";
import { EditorView, keymap } from "@codemirror/view";
import ReactCodeMirror from "@uiw/react-codemirror";
import { codeHighlighter } from "./highlight";

const theme = EditorView.theme(
  {
    "&": {
      height: "100%",
      backgroundColor: "var(--editor-bg)",
      color: "var(--editor-text)",
    },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": { fontFamily: "var(--font-mono)", lineHeight: "1.65" },
    ".cm-content": { padding: "10px 0", caretColor: "var(--accent)" },
    ".cm-line": { padding: "0 14px 0 6px" },
    ".cm-gutters": {
      border: "0",
      backgroundColor: "var(--editor-bg)",
      color: "var(--editor-gutter)",
    },
    ".cm-lineNumbers .cm-gutterElement": {
      minWidth: "44px",
      padding: "0 14px 0 0",
    },
    ".cm-activeLine": { backgroundColor: "var(--editor-line)" },
    ".cm-activeLineGutter": {
      backgroundColor: "var(--editor-line)",
      color: "var(--text)",
    },
    ".cm-cursor": { borderLeft: "2px solid var(--accent)" },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground":
      { backgroundColor: "var(--editor-selection)" },
    // 선택은 글자 뒤에 그려진다. 현재 줄의 바탕이 선택을 가리지 않게 한다.
    "&.cm-focused .cm-activeLine": {
      backgroundColor: "color-mix(in srgb, var(--text) 6%, transparent)",
    },
    ".cm-selectionMatch": { backgroundColor: "var(--accent-soft)" },
    "&.cm-focused .cm-matchingBracket": {
      outline: "1px solid var(--border-strong)",
      backgroundColor: "transparent",
    },
  },
  { dark: true }
);

/** 고른 줄은 통째로 들여쓰고, 고른 것이 없으면 커서 자리에 두 칸을 넣는다. */
const tabKeys = keymap.of([
  {
    key: "Tab",
    run: view => {
      if (view.state.selection.ranges.some(range => !range.empty)) {
        return indentMore(view);
      }
      view.dispatch(view.state.replaceSelection("  "), {
        scrollIntoView: true,
        userEvent: "input",
      });
      return true;
    },
    shift: indentLess,
  },
]);

interface Props {
  value: string;
  onChange: (next: string) => void;
  onMove: (line: number, column: number) => void;
  label: string;
  /** 키보드로 빠져나가는 방법. 화면 낭독기가 읽는다. */
  description: string;
}

/** CodeMirror 본체. 무거워서 CodeEditor가 필요할 때 불러온다. */
const CodeMirrorEditor = ({
  value,
  onChange,
  onMove,
  label,
  description,
}: Props) => {
  const extensions = useMemo(
    () => [
      html({ matchClosingTags: false, autoCloseTags: false }),
      syntaxHighlighting(codeHighlighter),
      tabKeys,
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({
        "aria-label": label,
        "aria-description": description,
      }),
    ],
    [label, description]
  );

  return (
    <ReactCodeMirror
      value={value}
      height="100%"
      width="100%"
      theme={theme}
      extensions={extensions}
      indentWithTab={false}
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        autocompletion: false,
        searchKeymap: false,
        closeBrackets: false,
        syntaxHighlighting: false,
      }}
      onChange={onChange}
      onUpdate={update => {
        if (!update.docChanged && !update.selectionSet) return;
        const { head } = update.state.selection.main;
        const line = update.state.doc.lineAt(head);
        onMove(line.number, head - line.from + 1);
      }}
    />
  );
};

export default CodeMirrorEditor;
