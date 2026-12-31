"use client";

import { type ComponentType, useEffect, useRef, useState } from "react";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import styles from "./Editor.module.css";
import { EditorStatus } from "./EditorChrome";

const TEXT: Record<Locale, { position: string; keys: string }> = {
  ko: {
    position: "줄 {line}, 칸 {column}",
    keys: "Tab: 2칸 들여쓰기 · Esc 후 Tab: 나가기",
  },
  en: {
    position: "Ln {line}, Col {column}",
    keys: "Tab: indent 2 spaces · Esc, then Tab: leave editor",
  },
  ja: {
    position: "行 {line}、列 {column}",
    keys: "Tab: スペース 2 つ · Esc の後に Tab: エディターから出る",
  },
  zh: {
    position: "行 {line}，列 {column}",
    keys: "Tab：缩进 2 个空格 · 先按 Esc 再按 Tab：离开编辑器",
  },
};

type TInner = ComponentType<{
  value: string;
  onChange: (next: string) => void;
  onMove: (line: number, column: number) => void;
  label: string;
  description: string;
}>;

interface Props {
  value: string;
  onChange: (next: string) => void;
  label: string;
  /** 상태 줄에 적는 언어 */
  language?: string;
  className?: string;
}

/**
 * 코드를 적는 칸. 적은 글자는 고치지 않고 그대로 넘긴다.
 * 화면에 보일 때 편집기를 불러오고, 그 전이나 못 불러왔을 때는 textarea로 적는다.
 */
export const CodeEditor = ({
  value,
  onChange,
  label,
  language,
  className,
}: Props) => {
  const t = TEXT[useLocale()];
  const root = useRef<HTMLDivElement>(null);
  const [Inner, setInner] = useState<TInner | null>(null);
  // 적는 도중에 칸이 바뀌면 포커스와 조합 중인 글자를 잃는다. 떠난 뒤에 바꾼다.
  const [typing, setTyping] = useState(false);
  const [position, setPosition] = useState({ line: 1, column: 1 });

  useEffect(() => {
    if (!root.current) return;
    let active = true;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      import("./CodeMirrorEditor")
        .then(module => active && setInner(() => module.default))
        .catch(() => undefined);
    });
    observer.observe(root.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  const ready = Inner !== null && !typing;

  return (
    <div
      ref={root}
      className={className ? `${styles.editor} ${className}` : styles.editor}
    >
      <div className={styles.input}>
        {ready ? (
          <Inner
            value={value}
            onChange={onChange}
            onMove={(line, column) => setPosition({ line, column })}
            label={label}
            description={t.keys}
          />
        ) : (
          <textarea
            className={styles.fallback}
            aria-label={label}
            value={value}
            onChange={event => onChange(event.target.value)}
            onFocus={() => setTyping(true)}
            onBlur={() => setTyping(false)}
            spellCheck={false}
            autoCapitalize="off"
          />
        )}
      </div>
      <EditorStatus
        language={language}
        position={t.position
          .replace("{line}", String(position.line))
          .replace("{column}", String(position.column))}
      >
        {t.keys}
      </EditorStatus>
    </div>
  );
};
