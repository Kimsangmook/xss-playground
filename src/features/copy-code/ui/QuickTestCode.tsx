"use client";

import { createTestCode } from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { trackEvent, useSiteOrigin } from "@/shared/lib";
import { CopyButton } from "@/shared/ui";
import { TEST_CODE_I18N } from "../i18n";

interface Props {
  slug: string;
}

/** 목록에서 바로 복사하는 단추. 기본 확인 방법의 코드를 복사한다. */
export const QuickTestCode = ({ slug }: Props) => {
  const locale = useLocale();
  const testCode = createTestCode(slug, useSiteOrigin(), locale);
  const t = TEST_CODE_I18N[locale];
  if (!testCode) return null;

  const { mode, code } = testCode.variants[0];
  return (
    <>
      <span>{t.modes[mode].name}</span>
      <CopyButton
        value={code}
        label={t.quickCopy}
        size="sm"
        onCopied={() =>
          trackEvent("test_code_copy", {
            scenario: slug,
            mode,
            place: "list",
            method: "button",
          })
        }
      />
    </>
  );
};
