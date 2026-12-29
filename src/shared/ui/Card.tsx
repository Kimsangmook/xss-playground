import type { HTMLAttributes, ReactNode } from "react";
import styles from "./Card.module.css";

interface Props extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  as?: "section" | "article" | "div" | "aside";
  /** 제목. 화면 구조에 맞는 수준을 headingLevel로 고른다. */
  title?: ReactNode;
  headingLevel?: "h2" | "h3";
  compact?: boolean;
}

export const Card = ({
  as: Tag = "section",
  title,
  headingLevel: Heading = "h2",
  compact = false,
  className,
  children,
  ...rest
}: Props) => (
  <Tag
    className={[styles.card, compact && styles.compact, className]
      .filter(Boolean)
      .join(" ")}
    {...rest}
  >
    {title && <Heading className={styles.title}>{title}</Heading>}
    {children}
  </Tag>
);
