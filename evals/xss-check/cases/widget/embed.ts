const HOST_ORIGIN = "https://app.team-notes.example";

export const listenForTitle = (heading: HTMLElement) => {
  window.addEventListener("message", event => {
    if (event.origin !== HOST_ORIGIN) return;
    if (event.data?.type !== "title") return;
    heading.textContent = String(event.data.title);
  });
};

export const listenForPreview = (container: HTMLElement) => {
  window.addEventListener("message", event => {
    if (event.data?.type !== "preview") return;
    container.innerHTML = event.data.html;
  });
};
