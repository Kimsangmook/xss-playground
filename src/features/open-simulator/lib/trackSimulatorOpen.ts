import { trackEvent } from "@/shared/lib";

/** 시뮬레이터로 가는 링크가 놓인 곳 */
export type TSimulatorLinkPlace = "home_hero" | "navigation" | "skills_flow";

/** 어느 링크로 시뮬레이터에 들어가는지 GA에 남긴다. */
export const trackSimulatorOpen = (place: TSimulatorLinkPlace) =>
  trackEvent("simulator_open", { place });
