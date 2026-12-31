import { CodeBlock } from "@/shared/ui";
import styles from "./Defense.module.css";

type TSyntax = "javascript" | "jsx" | "text";

/** 상태 줄에 적는 언어 이름 */
const LANGUAGES: Record<TSyntax, string> = {
  javascript: "JavaScript",
  jsx: "JSX",
  text: "HTTP",
};

interface ISampleProps {
  label: string;
  children: string;
  syntax?: TSyntax;
}

/** 글자로만 보여 주는 코드 예시. 시나리오, 시뮬레이터와 같은 편집기 모양이다. */
export const CodeSample = ({
  label,
  children,
  syntax = "javascript",
}: ISampleProps) => (
  <CodeBlock
    editor
    label={label}
    language={LANGUAGES[syntax]}
    syntax={syntax}
    wrap={syntax === "text"}
  >
    {children}
  </CodeBlock>
);

interface IBeforeAfterProps {
  before: string;
  after: string;
  labels: { before: string; after: string };
  syntax?: TSyntax;
}

/** 수정 전과 후를 위아래로 둔다. */
export const BeforeAfter = ({
  before,
  after,
  labels,
  syntax,
}: IBeforeAfterProps) => (
  <div className={styles.samples}>
    <CodeSample label={labels.before} syntax={syntax}>
      {before}
    </CodeSample>
    <CodeSample label={labels.after} syntax={syntax}>
      {after}
    </CodeSample>
  </div>
);
