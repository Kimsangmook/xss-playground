const URL_TEXT = /https?:\/\/[^\s<"]+/g;

export const linkUrls = (root: HTMLElement) => {
  root.querySelectorAll("p").forEach(paragraph => {
    paragraph.innerHTML = paragraph.innerHTML.replace(
      URL_TEXT,
      url => `<a href="${url}">${url}</a>`
    );
  });
};

export const wrapTables = (root: HTMLElement) => {
  root.querySelectorAll("table").forEach(table => {
    const wrapper = document.createElement("div");
    wrapper.className = "table-scroll";
    table.replaceWith(wrapper);
    wrapper.append(table);
  });
};
