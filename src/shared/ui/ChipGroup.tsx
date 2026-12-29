"use client";

import { Icon } from "./Icon";
import { moveFocus } from "./moveFocus";
import styles from "./ChipGroup.module.css";

interface IChip<T extends string> {
  value: T;
  label: string;
  /** 이름 옆에 적는 개수 */
  count?: number;
  disabled?: boolean;
}

interface Props<T extends string> {
  /** 묶음의 이름. 화면 낭독기가 읽는다. */
  label: string;
  options: IChip<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** 목록을 거르는 칩 묶음. Tab으로 들어와 화살표로 옮기고 Enter나 Space로 고른다. */
export const ChipGroup = <T extends string>({
  label,
  options,
  value,
  onChange,
}: Props<T>) => (
  <div
    role="group"
    aria-label={label}
    className={styles.root}
    onKeyDown={moveFocus}
  >
    {options.map(option => {
      const selected = option.value === value;
      return (
        <button
          key={option.value}
          type="button"
          className={styles.chip}
          aria-pressed={selected}
          disabled={option.disabled}
          tabIndex={selected ? 0 : -1}
          onClick={() => onChange(option.value)}
        >
          {selected && <Icon name="check" size={12} />}
          {option.label}
          {option.count !== undefined && (
            <span className={styles.count}>{option.count}</span>
          )}
        </button>
      );
    })}
  </div>
);
