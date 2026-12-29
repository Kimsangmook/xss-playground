import { type Locale } from "@/shared/config";
import { findScenario } from "../model/scenarios";
import type { IScenarioPageI18n } from "../model/types";

import { I18N as autoDownload } from "./auto-download";
import { I18N as autoplayMedia } from "./autoplay-media";
import { I18N as beaconExfil } from "./beacon-exfil";
import { I18N as blindXssWorkflow } from "./blind-xss-workflow";
import { I18N as chainedAttack } from "./chained-attack";
import { I18N as clipboardHijack } from "./clipboard-hijack";
import { I18N as cssContextInjection } from "./css-context-injection";
import { I18N as csrfImage } from "./csrf-image";
import { I18N as dataUrlWrapper } from "./data-url-wrapper";
import { I18N as delayedAttack } from "./delayed-attack";
import { I18N as domInnerhtmlSink } from "./dom-innerhtml-sink";
import { I18N as encodedProtocolBypass } from "./encoded-protocol-bypass";
import { I18N as eventHandlerAttribute } from "./event-handler-attribute";
import { I18N as fileUploadPreviewXss } from "./file-upload-preview-xss";
import { I18N as formAutoSubmit } from "./form-auto-submit";
import { I18N as fullscreenOverlay } from "./fullscreen-overlay";
import { I18N as historyPollution } from "./history-pollution";
import { I18N as javascriptUrl } from "./javascript-url";
import { I18N as jsContextBreakout } from "./js-context-breakout";
import { I18N as markdownLinkXss } from "./markdown-link-xss";
import { I18N as notificationPermission } from "./notification-permission";
import { I18N as parentMessageListenerProbe } from "./parent-message-listener-probe";
import { I18N as phishingForm } from "./phishing-form";
import { I18N as popupSpam } from "./popup-spam";
import { I18N as postMessage } from "./post-message";
import { I18N as profileRenderingXss } from "./profile-rendering-xss";
import { I18N as scriptTagInjection } from "./script-tag-injection";
import { I18N as sopProbe } from "./sop-probe";
import { I18N as svgOnload } from "./svg-onload";
import { I18N as tokenExfil } from "./token-exfil";
import { I18N as topRedirect } from "./top-redirect";

/** 시나리오마다 가진 키가 달라, 각 파일의 정확한 타입을 유지한다. */
export const SCENARIO_I18N = {
  "script-tag-injection": scriptTagInjection,
  "event-handler-attribute": eventHandlerAttribute,
  "javascript-url": javascriptUrl,
  "svg-onload": svgOnload,
  "dom-innerhtml-sink": domInnerhtmlSink,
  "js-context-breakout": jsContextBreakout,
  "css-context-injection": cssContextInjection,
  "encoded-protocol-bypass": encodedProtocolBypass,
  "data-url-wrapper": dataUrlWrapper,
  "markdown-link-xss": markdownLinkXss,
  "file-upload-preview-xss": fileUploadPreviewXss,
  "profile-rendering-xss": profileRenderingXss,
  "blind-xss-workflow": blindXssWorkflow,
  "top-redirect": topRedirect,
  "post-message": postMessage,
  "phishing-form": phishingForm,
  "auto-download": autoDownload,
  "popup-spam": popupSpam,
  "autoplay-media": autoplayMedia,
  "notification-permission": notificationPermission,
  "clipboard-hijack": clipboardHijack,
  "fullscreen-overlay": fullscreenOverlay,
  "history-pollution": historyPollution,
  "sop-probe": sopProbe,
  "form-auto-submit": formAutoSubmit,
  "beacon-exfil": beaconExfil,
  "csrf-image": csrfImage,
  "token-exfil": tokenExfil,
  "parent-message-listener-probe": parentMessageListenerProbe,
  "delayed-attack": delayedAttack,
  "chained-attack": chainedAttack,
} satisfies Record<string, Record<Locale, IScenarioPageI18n>>;

const TABLE: Record<string, Record<Locale, IScenarioPageI18n> | undefined> =
  SCENARIO_I18N;

export const getScenarioI18n = (
  locale: Locale,
  slug: string
): IScenarioPageI18n | null => {
  const scenario = findScenario(slug);
  const source = TABLE[slug]?.[locale];
  if (!source) return scenario ?? null;

  return {
    ...source,
    checks: source.checks ?? scenario?.checks,
    payloads: source.payloads ?? scenario?.payloads,
  };
};
