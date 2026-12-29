"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { ComponentType } from "react";
import { findScenario, getScenarioI18n, SCENARIOS } from "@/entities/scenario";
import { EmbedSnippet, TestCodePanel } from "@/features/copy-code";
import { PayloadLab } from "@/features/preview-input";
import { getDictionary, useLocale } from "@/shared/i18n";
import { AdSlot, CodeText, Page } from "@/shared/ui";
import { NAV_I18N } from "../i18n";
import { PayloadVariants } from "./PayloadVariants";
import styles from "./Scenario.module.css";
import { ScenarioFacts } from "./ScenarioFacts";
import { ScenarioHeader } from "./ScenarioHeader";

/** 직접 조작하는 실습이 있는 시나리오. 나머지는 입력 미리보기를 쓴다. */
const LABS: Record<string, ComponentType> = {
  "auto-download": dynamic(() =>
    import("./labs/AutoDownloadLab").then(m => m.AutoDownloadLab)
  ),
  "autoplay-media": dynamic(() =>
    import("./labs/AutoplayMediaLab").then(m => m.AutoplayMediaLab)
  ),
  "beacon-exfil": dynamic(() =>
    import("./labs/BeaconExfilLab").then(m => m.BeaconExfilLab)
  ),
  "chained-attack": dynamic(() =>
    import("./labs/ChainedAttackLab").then(m => m.ChainedAttackLab)
  ),
  "clipboard-hijack": dynamic(() =>
    import("./labs/ClipboardHijackLab").then(m => m.ClipboardHijackLab)
  ),
  "csrf-image": dynamic(() =>
    import("./labs/CsrfImageLab").then(m => m.CsrfImageLab)
  ),
  "delayed-attack": dynamic(() =>
    import("./labs/DelayedAttackLab").then(m => m.DelayedAttackLab)
  ),
  "form-auto-submit": dynamic(() =>
    import("./labs/FormAutoSubmitLab").then(m => m.FormAutoSubmitLab)
  ),
  "fullscreen-overlay": dynamic(() =>
    import("./labs/FullscreenOverlayLab").then(m => m.FullscreenOverlayLab)
  ),
  "history-pollution": dynamic(() =>
    import("./labs/HistoryPollutionLab").then(m => m.HistoryPollutionLab)
  ),
  "notification-permission": dynamic(() =>
    import("./labs/NotificationPermissionLab").then(
      m => m.NotificationPermissionLab
    )
  ),
  "parent-message-listener-probe": dynamic(() =>
    import("./labs/ParentMessageListenerProbeLab").then(
      m => m.ParentMessageListenerProbeLab
    )
  ),
  "phishing-form": dynamic(() =>
    import("./labs/PhishingFormLab").then(m => m.PhishingFormLab)
  ),
  "popup-spam": dynamic(() =>
    import("./labs/PopupSpamLab").then(m => m.PopupSpamLab)
  ),
  "post-message": dynamic(() =>
    import("./labs/PostMessageLab").then(m => m.PostMessageLab)
  ),
  "sop-probe": dynamic(() =>
    import("./labs/SopProbeLab").then(m => m.SopProbeLab)
  ),
  "token-exfil": dynamic(() =>
    import("./labs/TokenExfilLab").then(m => m.TokenExfilLab)
  ),
  "top-redirect": dynamic(() =>
    import("./labs/TopRedirectLab").then(m => m.TopRedirectLab)
  ),
};

interface Props {
  slug: string;
}

export const ScenarioContent = ({ slug }: Props) => {
  const locale = useLocale();
  const scenario = findScenario(slug)!;
  const t = getScenarioI18n(locale, slug)!;
  const { explanation } = getDictionary(locale).scenarioPage;
  const nav = NAV_I18N[locale];
  const Lab = LABS[slug];

  const index = SCENARIOS.indexOf(scenario);
  const pager = [
    { label: nav.previous, to: SCENARIOS[index - 1] },
    { label: nav.next, to: SCENARIOS[index + 1] },
  ];

  return (
    <Page>
      <ScenarioHeader scenario={scenario} />

      {/* 테스트 코드 묶음을 e2e가 section으로 찾으므로 바깥은 div로 둔다. */}
      <div className={styles.layout}>
        <div className={styles.content}>
          <TestCodePanel slug={slug} />
          {t.payloads && <PayloadVariants payloads={t.payloads} />}

          <div className={styles.lab} aria-label={nav.lab} role="region">
            {Lab ? <Lab /> : <PayloadLab slug={slug} />}
          </div>

          <div className={styles.explanation}>
            <h2>{explanation}</h2>
            <ul>
              {(t.explanation ?? []).map(text => (
                <li key={text}>
                  <CodeText>{text}</CodeText>
                </li>
              ))}
            </ul>
          </div>

          {Lab && <EmbedSnippet slug={slug} />}
        </div>

        {/* 광고가 스크롤을 따라다니지 않게 이 단은 고정하지 않는다. */}
        <aside data-only-standalone>
          <ScenarioFacts scenario={scenario} />
          <AdSlot key={slug} name="scenarioSide" shape="side" />
        </aside>
      </div>

      <nav className={styles.pager} aria-label={nav.pager} data-only-standalone>
        {pager.map(({ label, to }) =>
          to ? (
            <Link key={label} href={`/${locale}/scenarios/${to.slug}`}>
              <span>{label}</span>
              <strong>{getScenarioI18n(locale, to.slug)?.title}</strong>
            </Link>
          ) : (
            <span key={label} />
          )
        )}
      </nav>
    </Page>
  );
};
