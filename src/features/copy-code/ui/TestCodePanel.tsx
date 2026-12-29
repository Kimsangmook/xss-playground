"use client";

import { useState } from "react";
import {
  createTestCode,
  createTestFile,
  getPlacementSample,
  TEST_GUIDE,
} from "@/entities/scenario";
import { useLocale } from "@/shared/i18n";
import { useSiteOrigin } from "@/shared/lib";
import { CopyButton } from "@/shared/ui";
import { TEST_CODE_I18N } from "../i18n";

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
  };

  return (
    <section
      className="card"
      aria-labelledby="test-code-title"
      data-only-standalone
    >
      <h2 id="test-code-title">{t.title}</h2>
      <p>{t.intro}</p>

      {variants.length > 1 && (
        <div className="actions" role="group" aria-label={t.variantLabel}>
          {variants.map((variant, index) => (
            <button
              key={variant.mode}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
            >
              {t.modes[variant.mode].name}
            </button>
          ))}
        </div>
      )}
      <p>
        <strong>{t.modes[mode].name}</strong> — {t.modes[mode].description}
      </p>

      <pre data-testid="test-code">{code}</pre>
      <div className="actions">
        <CopyButton value={code} label={t.copy} />
        <button type="button" onClick={handleDownload}>
          {t.download}
        </button>
      </div>
      {!isFile && <p>{t.downloadHint}</p>}
      {variants.length > 1 && mode === "move" && (
        <p className="callout">{t.sharedWarning}</p>
      )}

      <h3>{t.placementHeading}</h3>
      <p>{t.placements[placement]}</p>
      {!isFile && placement !== "html" && (
        <details>
          <summary>{t.sampleHeading}</summary>
          <pre>{getPlacementSample(placement, INPUT_MARK)}</pre>
        </details>
      )}

      <h3>{t.expectedHeading}</h3>
      <p>{guide.expected}</p>
      <h3>{t.blockedHeading}</h3>
      <p>{guide.blocked}</p>
      <p>{t.safety}</p>
    </section>
  );
};
