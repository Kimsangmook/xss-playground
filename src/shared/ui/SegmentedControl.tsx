"use client";

import type { CSSProperties } from "react";
import { moveFocus } from "./moveFocus";
import styles from "./SegmentedControl.module.css";

interface Props<T extends string> {
  /** 묶음의 이름. 화면 낭독기가 읽는다. */
  label: string;
  options: { value: T; label: string }[];
  /** 고른 값. 목록에 없으면 아무것도 고르지 않은 것으로 본다. */
  value: T | null;
  onChange: (value: T) => void;
  /** 한 줄에 놓을 개수. 기본은 모두 한 줄 */
  columns?: number;
  /** 놓인 칸의 폭을 모두 쓴다. */
  fill?: boolean;
}

/** 2~5개의 짧은 선택지 가운데 하나를 고른다. 고른 표시가 미끄러져 옮겨 간다. */
export const SegmentedControl = <T extends string>({
  label,
  options,
  value,
  onChange,
  columns = options.length,
  fill = false,
}: Props<T>) => {
  const selected = options.findIndex(option => option.value === value);
  // 고른 것이 없으면 첫 단추로 들어온다.
  const tabStop = Math.max(selected, 0);

  return (
    <div
      role="group"
      aria-label={label}
      className={fill ? `${styles.root} ${styles.fill}` : styles.root}
      style={
        {
          "--columns": columns,
          "--rows": Math.ceil(options.length / columns),
          "--column": selected % columns,
          "--row": Math.floor(selected / columns),
        } as CSSProperties
      }
      onKeyDown={event => {
        const next = moveFocus(event);
        if (next?.value) onChange(next.value as T);
      }}
    >
      {selected >= 0 && <span className={styles.thumb} aria-hidden="true" />}
      {options.map((option, index) => (
        <button
          key={option.value}
          type="button"
          value={option.value}
          className={styles.segment}
          aria-pressed={index === selected}
          tabIndex={index === tabStop ? 0 : -1}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
