"use client";

import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
  useImperativeHandle,
  useRef,
} from "react";
import { Icon } from "./Icon";
import styles from "./SearchField.module.css";

interface Props
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "value" | "onChange" | "size"
  > {
  value: string;
  onValueChange: (value: string) => void;
  /** 지우기 단추의 이름 */
  clearLabel: string;
  /** 지울 것이 없을 때 오른쪽에 보여 줄 것. 단축키 안내 등 */
  hint?: ReactNode;
  size?: "md" | "lg";
}

/** 목록을 바로 거르는 검색 칸. 지우기 단추의 자리를 미리 잡아 폭이 변하지 않는다. */
export const SearchField = forwardRef<HTMLInputElement, Props>(
  (
    { value, onValueChange, clearLabel, hint, size = "md", className, ...rest },
    ref
  ) => {
    const input = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => input.current as HTMLInputElement);

    return (
      <span
        className={[styles.field, size === "lg" && styles.lg, className]
          .filter(Boolean)
          .join(" ")}
      >
        <Icon name="search" className={styles.icon} />
        <input
          ref={input}
          type="search"
          value={value}
          autoComplete="off"
          spellCheck={false}
          onChange={event => onValueChange(event.target.value)}
          {...rest}
        />
        <span className={styles.slot}>
          {value ? (
            <button
              type="button"
              className={styles.clear}
              aria-label={clearLabel}
              onClick={() => {
                onValueChange("");
                input.current?.focus();
              }}
            >
              <Icon name="close" size={14} />
            </button>
          ) : (
            hint
          )}
        </span>
      </span>
    );
  }
);
SearchField.displayName = "SearchField";
