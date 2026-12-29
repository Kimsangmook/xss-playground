import type { ReactNode } from "react";
import styles from "./Kbd.module.css";

/** 누를 키를 보여 준다. */
export const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd className={styles.kbd}>{children}</kbd>
);
