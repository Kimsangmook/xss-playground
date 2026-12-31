"use client";

import Link from "next/link";
import { createTestFile, TEST_GUIDE } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import { copyHandlers, downloadFile, trackEvent } from "@/shared/lib";
import { Button, Callout, CodeBlock, SegmentedControl } from "@/shared/ui";
import { I18N } from "../i18n";
import {
  CHECK_SCENARIO,
  createCheckCode,
  type TCheckId,
  type TCheckResult,
} from "../model/checks";
import styles from "./Check.module.css";

interface Props {
  id: TCheckId;
  locale: Locale;
  origin: string;
  result: TCheckResult | null;
  onMark: (result: TCheckResult) => void;
}

/** 기능 하나에 넣을 코드와 결과 표시 */
export const CheckItem = ({ id, locale, origin, result, onMark }: Props) => {
  const t = I18N[locale];
  const { name, how } = t.features[id];
  const scenario = CHECK_SCENARIO[id];
  const check = createCheckCode(id, origin, locale);
  if (!check) return null;
  const { mode, code } = check;

  const handleDownload = () => {
    downloadFile(createTestFile("svgFile", code));
    trackEvent("test_code_download", { scenario, mode });
  };

  return (
    <li className={styles.item} data-testid={`check-${id}`}>
      <h3>{name}</h3>
      <p>{how}</p>
      <CodeBlock
        editor
        label={t.code}
        copyLabel={t.copy}
        {...copyHandlers(method =>
          trackEvent("test_code_copy", {
            scenario,
            mode,
            place: "check",
            method,
          })
        )}
      >
        {code}
      </CodeBlock>
      {id === "upload" && (
        <Button className={styles.download} onClick={handleDownload}>
          {t.download}
        </Button>
      )}
      <p>{t.signs[mode]}</p>
      <SegmentedControl
        label={`${name}: ${t.resultLabel}`}
        value={result}
        onChange={onMark}
        options={[
          { value: "ran", label: t.results.ran },
          { value: "notRun", label: t.results.notRun },
        ]}
      />
      {result && (
        <Callout
          tone={result === "ran" ? "danger" : "note"}
          className={styles.note}
        >
          {result === "ran" ? t.ranNote : TEST_GUIDE[scenario][locale].blocked}{" "}
          {result === "ran" && (
            <Link
              href={`/${locale}/scenarios/${scenario}#defense`}
              target="_blank"
            >
              {t.defense}
            </Link>
          )}
        </Callout>
      )}
    </li>
  );
};
