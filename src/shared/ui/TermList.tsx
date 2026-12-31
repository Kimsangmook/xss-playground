import type { CSSProperties, ReactNode } from "react";
import styles from "./TermList.module.css";

interface ITerm {
  /** 목록 안에서 겹치지 않는 값 */
  key: string;
  term: ReactNode;
  body: ReactNode;
}

interface Props {
  items: readonly ITerm[];
  /** 용어 단의 폭(px). 기본은 200이다. */
  termWidth?: number;
}

/** 용어와 설명을 줄로 나눠 보여 주는 목록 */
export const TermList = ({ items, termWidth }: Props) => (
  <dl
    className={styles.terms}
    style={
      termWidth
        ? ({ "--term-width": `${termWidth}px` } as CSSProperties)
        : undefined
    }
  >
    {items.map(item => (
      <div key={item.key}>
        <dt>{item.term}</dt>
        <dd>{item.body}</dd>
      </div>
    ))}
  </dl>
);
