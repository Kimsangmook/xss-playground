"use client";

import {
  type DetailsHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import styles from "./Disclosure.module.css";
import { Icon } from "./Icon";

interface Props
  extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, "title"> {
  title: ReactNode;
  /** 접힌 채로도 무엇이 들었는지 알려 주는 한 줄 */
  hint?: ReactNode;
  headingLevel?: "h2" | "h3";
  children: ReactNode;
}

/**
 * 가끔만 쓰는 내용을 접어 둔다. 내용은 서버 HTML에 그대로 있어
 * 페이지 안 찾기와 검색 엔진이 읽고, 키보드로는 Enter나 Space로 연다.
 */
export const Disclosure = ({
  title,
  hint,
  headingLevel: Heading = "h2",
  children,
  ...rest
}: Props) => {
  const details = useRef<HTMLDetailsElement>(null);

  // 주소의 #이 이 안을 가리키면 펼친 뒤 그 자리로 간다.
  useEffect(() => {
    const openForHash = () => {
      const name = decodeURIComponent(window.location.hash.slice(1));
      const target = name && document.getElementById(name);
      const self = details.current;
      if (!target || !self?.contains(target) || self.open) return;
      self.open = true;
      target.scrollIntoView();
    };
    openForHash();
    window.addEventListener("hashchange", openForHash);
    return () => window.removeEventListener("hashchange", openForHash);
  }, []);

  return (
    <details ref={details} className={styles.disclosure} {...rest}>
      <summary>
        <Icon name="chevron" className={styles.marker} />
        <Heading className={styles.title}>{title}</Heading>
        {hint && <span className={styles.hint}>{hint}</span>}
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
};
