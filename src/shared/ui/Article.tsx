import type { ReactNode } from "react";
import styles from "./Article.module.css";

interface Props {
  children: ReactNode;
  /** 화면마다 더하는 모양 */
  className?: string;
}

/** 제목과 줄로 구역을 나누는 한 편의 글. 구역은 section과 h2로 적는다. */
export const Article = ({ children, className }: Props) => (
  <article
    className={className ? `${styles.article} ${className}` : styles.article}
  >
    {children}
  </article>
);

interface ITocProps {
  /** 목차 이름의 id. 화면 안에서 하나뿐이어야 한다. */
  id: string;
  label: string;
  sections: readonly { id: string; title: string }[];
}

/** 글 머리의 목차. 구역의 id로 보낸다. */
export const Toc = ({ id, label, sections }: ITocProps) => (
  <nav className={styles.toc} aria-labelledby={id}>
    <strong id={id}>{label}</strong>
    <ol className={styles.tocList}>
      {sections.map(section => (
        <li key={section.id}>
          <a href={`#${section.id}`}>{section.title}</a>
        </li>
      ))}
    </ol>
  </nav>
);
