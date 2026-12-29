import type { CSSProperties, ReactNode } from "react";
import styles from "./CardGrid.module.css";

interface Props {
  /** 카드 한 장의 최소 폭(px). 이보다 좁아지면 열을 줄인다. */
  minWidth?: number;
  children: ReactNode;
}

export const CardGrid = ({ minWidth = 280, children }: Props) => (
  <div
    className={styles.grid}
    style={{ "--min": `${minWidth}px` } as CSSProperties}
  >
    {children}
  </div>
);
