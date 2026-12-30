type TGtag = (
  command: "event",
  name: string,
  params: Record<string, string>
) => void;

/** GA에 이벤트를 보낸다. GA가 없거나 차단된 화면에서는 아무 일도 하지 않는다. */
export const trackEvent = (name: string, params: Record<string, string>) => {
  (window as Window & { gtag?: TGtag }).gtag?.("event", name, params);
};
