"use client";

import { useState } from "react";
import {
  createTestCode,
  createTestFile,
  getPlacementSample,
  TEST_GUIDE,
} from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { copyHandlers, trackEvent, useSiteOrigin } from "@/shared/lib";
import {
  Button,
  Callout,
  Card,
  CodeBlock,
  CopyButton,
  SegmentedControl,
} from "@/shared/ui";
import { TEST_CODE_I18N } from "../i18n";
import styles from "./CopyCode.module.css";

/** 이보다 긴 코드는 접어, 복사 단추와 안내가 한 화면에 들어오게 한다. */
const MAX_LINES = 12;

/** 취약한 코드 예시에서 입력값이 들어갈 자리 */
const INPUT_MARK = "{{ input }}";

interface Props {
  slug: string;
}

export const TestCodePanel = ({ slug }: Props) => {
  const locale = useLocale();
  const origin = useSiteOrigin();
  const [selected, setSelected] = useState(0);
  const t = TEST_CODE_I18N[locale];
  const guide = TEST_GUIDE[slug]?.[locale];
  const testCode = createTestCode(slug, origin, locale);
  if (!testCode || !guide) return null;

  const { placement, variants } = testCode;
  const { mode, code } = variants[selected] ?? variants[0];
  const isFile = placement === "svgFile";

  const { onCopied, onCopy } = copyHandlers(method =>
    trackEvent("test_code_copy", {
      scenario: slug,
      mode,
      place: "scenario",
      method,
    })
  );

  const handleDownload = () => {
    const file = createTestFile(placement, code);
    const url = URL.createObjectURL(
      new Blob([file.content], { type: file.type })
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackEvent("test_code_download", { scenario: slug, mode });
  };

  return (
    <Card aria-labelledby="test-code-title" data-only-standalone>
      <h2 id="test-code-title">{t.title}</h2>
      <p>{t.intro}</p>

      {variants.length > 1 && (
        <div className={styles.modes}>
          <SegmentedControl
            label={t.variantLabel}
            value={mode}
            onChange={next =>
              setSelected(variants.findIndex(item => item.mode === next))
            }
            options={variants.map(variant => ({
              value: variant.mode,
              label: t.modes[variant.mode].name,
            }))}
          />
        </div>
      )}
      <p className={styles.mode}>
        <strong>{t.modes[mode].name}</strong> — {t.modes[mode].description}
      </p>

      <CodeBlock
        className={styles.code}
        data-testid="test-code"
        label={isFile ? createTestFile(placement, code).name : t.codeLabel}
        maxLines={MAX_LINES}
        onCopy={onCopy}
      >
        {code}
      </CodeBlock>
      <div className={styles.actions}>
        <CopyButton
          value={code}
          label={t.copy}
          variant="primary"
          size="lg"
          onCopied={onCopied}
        />
        <Button size="lg" onClick={handleDownload}>
          {t.download}
        </Button>
        {!isFile && <p>{t.downloadHint}</p>}
      </div>
      {variants.length > 1 && mode === "move" && (
        <Callout as="p">{t.sharedWarning}</Callout>
      )}

      <dl className={styles.guide}>
        <div>
          <dt>{t.placementHeading}</dt>
          <dd>
            {t.placements[placement]}
            {!isFile && placement !== "html" && (
              <details>
                <summary>{t.sampleHeading}</summary>
                <CodeBlock>
                  {getPlacementSample(placement, INPUT_MARK)}
                </CodeBlock>
              </details>
            )}
          </dd>
        </div>
        <div>
          <dt>{t.expectedHeading}</dt>
          <dd>{guide.expected}</dd>
        </div>
        <div>
          <dt>{t.blockedHeading}</dt>
          <dd>{guide.blocked}</dd>
        </div>
      </dl>
      <p className={styles.safety}>{t.safety}</p>
    </Card>
  );
};
