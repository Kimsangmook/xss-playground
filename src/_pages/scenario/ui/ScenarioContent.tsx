"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { PayloadScenario } from "./PayloadScenario";

/** 직접 조작하는 실습이 있는 시나리오. 나머지는 PayloadScenario가 그린다. */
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
  const Lab = LABS[slug];
  return Lab ? <Lab /> : <PayloadScenario slug={slug} />;
};
