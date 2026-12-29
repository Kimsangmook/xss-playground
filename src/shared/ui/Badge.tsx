import type { ReactNode } from "react";
import styles from "./Badge.module.css";

interface Props {
  tone?: "neutral" | "ok" | "warn" | "danger" | "accent";
  children: ReactNode;
}

export const Badge = ({ tone = "neutral", children }: Props) => (
  <span
    className={
      tone === "neutral" ? styles.badge : `${styles.badge} ${styles[tone]}`
    }
  >
    {children}
  </span>
);
