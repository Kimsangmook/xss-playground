"use client";

import type { ReactNode } from "react";
import type { Locale } from "@/shared/config";
import { useLocale } from "@/shared/i18n";
import styles from "./Editor.module.css";

const READ_ONLY: Record<Locale, string> = {
  ko: "읽기 전용",
  en: "Read-only",
  ja: "読み取り専用",
  zh: "只读",
};

interface IBarProps {
  /** 탭에 적는 이름 */
  title: ReactNode;
  /** 오른쪽 끝에 두는 단추 */
  children?: ReactNode;
}

/** 편집기 위의 탭 줄 */
export const EditorBar = ({ title, children }: IBarProps) => (
  <div className={styles.bar}>
    <span className={styles.tab}>
      <span className={styles.glyph} aria-hidden="true">
        {"<>"}
      </span>
      <span className={styles.name}>{title}</span>
    </span>
    {children && <span className={styles.actions}>{children}</span>}
  </div>
);

interface IStatusProps {
  children: ReactNode;
  position?: string;
  language?: string;
}

/** 편집기 아래의 상태 줄 */
export const EditorStatus = ({
  children,
  position,
  language,
}: IStatusProps) => (
  <div className={styles.status}>
    <span>{children}</span>
    {position && <span>{position}</span>}
    {language && <span>{language}</span>}
  </div>
);

/** 고칠 수 없는 코드의 상태 줄 */
export const ReadOnlyStatus = ({ language }: { language: string }) => (
  <EditorStatus language={language}>{READ_ONLY[useLocale()]}</EditorStatus>
);
