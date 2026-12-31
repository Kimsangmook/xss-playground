"use client";

import {
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  useId,
  useState,
} from "react";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import styles from "./CodeBlock.module.css";
import { CodeLines } from "./CodeLines";
import { CopyButton } from "./CopyButton";
import editorStyles from "./Editor.module.css";
import { EditorBar, ReadOnlyStatus } from "./EditorChrome";
import type { TSyntax } from "./highlight";
import { Icon } from "./Icon";

const TEXT: Record<Locale, { showAll: string; collapse: string }> = {
  ko: { showAll: "모두 보기 ({count}줄)", collapse: "접기" },
  en: { showAll: "Show all ({count} lines)", collapse: "Show less" },
  ja: { showAll: "すべて表示（{count} 行）", collapse: "折りたたむ" },
  zh: { showAll: "显示全部（{count} 行）", collapse: "收起" },
};

interface Props extends HTMLAttributes<HTMLPreElement> {
  children: string;
  /** false면 접지 않고 가로로 스크롤한다. */
  wrap?: boolean;
  /** 길면 높이를 제한하고 안에서 스크롤한다. */
  scroll?: boolean;
  /** 머리줄에 적는 이름. 언어나 파일 이름을 준다. */
  label?: string;
  /** 주면 머리줄에 복사 단추를 둔다. */
  copyLabel?: string;
  /** 복사 단추로 복사했을 때 부른다. 직접 선택한 복사는 `onCopy`로 받는다. */
  onCopied?: () => void;
  /** 머리줄에서 복사 단추 앞에 두는 것. 내려받기 링크처럼 이 코드에 딸린 동작이다. */
  actions?: ReactNode;
  /** 코드 편집기처럼 탭, 줄 번호, 색을 붙인다. HTML과 그 안의 코드에 쓴다. */
  editor?: boolean;
  /** 편집기 모양일 때 아래 상태 줄에 적는 언어. 없으면 상태 줄도 없다. */
  language?: string;
  /** 편집기 모양일 때 색을 나눌 문법. 기본은 HTML이다. */
  syntax?: TSyntax;
  /** 이 줄 수보다 길면 접고 “모두 보기”를 둔다. */
  maxLines?: number;
}

export const CodeBlock = ({
  children,
  wrap = true,
  scroll = false,
  label,
  copyLabel,
  onCopied,
  actions,
  maxLines,
  editor = false,
  language,
  syntax,
  className,
  ...rest
}: Props) => {
  const t = TEXT[useLocale()];
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const lineCount = children.replace(/\n$/, "").split("\n").length;
  const foldable = maxLines !== undefined && lineCount > maxLines;
  const folded = foldable && !expanded;
  const framed = Boolean(label || copyLabel || foldable || editor);

  const pre = (
    <pre
      id={foldable ? id : undefined}
      className={[
        styles.code,
        editor && editorStyles.code,
        wrap && styles.wrap,
        scroll && styles.scroll,
        framed && styles.inFrame,
        folded && styles.folded,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      // 접힌 높이는 줄 수로 정한다.
      style={folded ? ({ "--lines": maxLines } as CSSProperties) : undefined}
      // 가로나 세로로 스크롤될 수 있어 키보드로도 닿게 한다.
      tabIndex={wrap && !scroll ? undefined : 0}
      {...rest}
    >
      {editor ? <CodeLines syntax={syntax}>{children}</CodeLines> : children}
    </pre>
  );

  if (!framed) return pre;

  const tools = (
    <>
      {actions}
      {copyLabel && (
        <CopyButton
          value={children}
          label={copyLabel}
          variant="quiet"
          size="sm"
          compact
          onCopied={onCopied}
        />
      )}
    </>
  );

  return (
    <div className={styles.frame}>
      {(label || copyLabel) &&
        (editor ? (
          <EditorBar title={label}>{tools}</EditorBar>
        ) : (
          <div className={styles.head}>
            <span className={styles.label}>{label}</span>
            <span className={styles.actions}>{tools}</span>
          </div>
        ))}
      {pre}
      {foldable && (
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(value => !value)}
        >
          {expanded
            ? t.collapse
            : t.showAll.replace("{count}", String(lineCount))}
          <Icon name="chevron" size={14} />
        </button>
      )}
      {editor && language && <ReadOnlyStatus language={language} />}
    </div>
  );
};
