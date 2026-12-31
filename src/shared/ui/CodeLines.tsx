"use client";

import { type ReactNode, useEffect, useMemo, useState } from "react";
import styles from "./Editor.module.css";
import type { IToken, TSyntax } from "./highlight";

export interface ICodeRange {
  from: number;
  to: number;
}

type TTokenize = (code: string, syntax: TSyntax) => IToken[];

const NO_TOKENS: IToken[] = [];
const NO_MARKS: ICodeRange[] = [];

/** from부터 to까지를 토큰 경계로 나눈다. 토큰 사이의 글자는 색 없이 둔다. */
const paint = (code: string, tokens: IToken[], from: number, to: number) => {
  const parts: ReactNode[] = [];
  let at = from;
  for (const token of tokens) {
    const start = Math.max(token.from, from);
    const end = Math.min(token.to, to);
    if (start >= end) continue;
    if (start > at) parts.push(code.slice(at, start));
    parts.push(
      <span key={start} className={token.className}>
        {code.slice(start, end)}
      </span>
    );
    at = end;
  }
  if (at < to) parts.push(code.slice(at, to));
  return parts;
};

interface Props {
  children: string;
  /** 밑줄로 알릴 범위. 겹치지 않고 앞에서부터 놓인다. */
  marks?: ICodeRange[];
  /** 색을 나눌 문법. 기본은 HTML이다. */
  syntax?: TSyntax;
}

/**
 * 줄 번호와 색이 있는 읽기 전용 코드. pre 안에 둔다.
 * 줄 번호는 CSS로 그려 복사한 글자에 섞이지 않는다.
 * 색을 나누는 코드는 나중에 불러온다. 색만 더해져 자리는 움직이지 않는다.
 */
export const CodeLines = ({
  children: code,
  marks = NO_MARKS,
  syntax = "html",
}: Props) => {
  const [tokenize, setTokenize] = useState<TTokenize | null>(null);

  useEffect(() => {
    let active = true;
    import("./highlight")
      .then(module => active && setTokenize(() => module.tokenize))
      // 못 불러와도 색 없이 읽을 수 있다.
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const tokens = useMemo(
    () => tokenize?.(code, syntax) ?? NO_TOKENS,
    [tokenize, code, syntax]
  );

  let offset = 0;
  return (
    <>
      {code.split("\n").map((line, index, lines) => {
        const from = offset;
        // 줄바꿈도 줄 안에 두어 선택해 복사하면 원문 그대로 남는다.
        const to = from + line.length + (index < lines.length - 1 ? 1 : 0);
        offset = to;
        const parts: ReactNode[] = [];
        let at = from;
        for (const mark of marks) {
          const start = Math.max(mark.from, from);
          const end = Math.min(mark.to, to);
          if (start >= end) continue;
          parts.push(...paint(code, tokens, at, start));
          parts.push(
            <mark key={`mark-${start}`}>{paint(code, tokens, start, end)}</mark>
          );
          at = end;
        }
        parts.push(...paint(code, tokens, at, to));
        return (
          <span key={index} className={styles.line}>
            {parts}
          </span>
        );
      })}
    </>
  );
};
