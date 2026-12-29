import type { ReactNode } from "react";
import styles from "./Page.module.css";

interface Props {
  /** prose: 읽는 글, default: 일반 화면, wide: 넓은 화면을 끝까지 쓰는 목록 */
  width?: "prose" | "default" | "wide";
  children: ReactNode;
}

export const Page = ({ width = "default", children }: Props) => (
  <div className={`${styles.page} ${styles[width]}`}>{children}</div>
);
