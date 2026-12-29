export const showNotice = () => {
  const banner = document.getElementById("notice");
  const notice = new URLSearchParams(location.search).get("notice");
  if (!banner || !notice) return;
  banner.innerHTML = `<strong>Notice</strong> ${notice}`;
  banner.hidden = false;
};

export const showUnreadCount = (badge: HTMLElement) => {
  const unread = new URLSearchParams(location.search).get("unread") ?? "";
  const count = Number.parseInt(unread, 10);
  badge.innerHTML = Number.isNaN(count) ? "" : `<b>${count}</b> unread`;
};
