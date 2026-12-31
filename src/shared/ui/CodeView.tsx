import type { HTMLAttributes } from "react";
import { CodeLines, type ICodeRange } from "./CodeLines";
import styles from "./Editor.module.css";
import { ReadOnlyStatus } from "./EditorChrome";

interface Props extends HTMLAttributes<HTMLPreElement> {
  children: string;
  /** 색과 밑줄로 알릴 범위 */
  marks: ICodeRange[];
  language: string;
}

/** 칸을 가득 채우는 읽기 전용 편집기. 테두리와 탭 줄은 쓰는 쪽이 둔다. */
export const CodeView = ({ children, marks, language, ...rest }: Props) => (
  <>
    <pre tabIndex={0} className={`${styles.code} ${styles.view}`} {...rest}>
      <CodeLines marks={marks}>{children}</CodeLines>
    </pre>
    <ReadOnlyStatus language={language} />
  </>
);
