import type { HTMLAttributes } from "react";
import styles from "./CodeBlock.module.css";

interface Props extends HTMLAttributes<HTMLPreElement> {
  children: string;
  /** false면 접지 않고 가로로 스크롤한다. */
  wrap?: boolean;
  /** 길면 높이를 제한하고 안에서 스크롤한다. */
  scroll?: boolean;
}

export const CodeBlock = ({
  children,
  wrap = true,
  scroll = false,
  className,
  ...rest
}: Props) => (
  <pre
    className={[
      styles.code,
      wrap && styles.wrap,
      scroll && styles.scroll,
      className,
    ]
      .filter(Boolean)
      .join(" ")}
    // 가로나 세로로 스크롤될 수 있어 키보드로도 닿게 한다.
    tabIndex={wrap && !scroll ? undefined : 0}
    {...rest}
  >
    {children}
  </pre>
);
