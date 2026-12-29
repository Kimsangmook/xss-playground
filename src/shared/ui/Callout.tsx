import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Callout.module.css";

interface Props extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  as?: "div" | "p" | "aside";
  tone?: "note" | "warn" | "danger" | "ok";
  title?: ReactNode;
}

export const Callout = ({
  as: Tag = "div",
  tone = "warn",
  title,
  className,
  children,
  ...rest
}: Props) => (
  <Tag
    className={[styles.callout, tone !== "note" && styles[tone], className]
      .filter(Boolean)
      .join(" ")}
    {...rest}
  >
    {title && <strong className={styles.title}>{title}</strong>}
    {children}
  </Tag>
);
