export interface Block {
  kind: string;
  text: string;
}

export interface ListBlock {
  style: string;
  items: string[];
}

const LIST_TAGS = new Map([
  ["bullet", "ul"],
  ["number", "ol"],
]);

export const renderBlock = ({ kind, text }: Block) => {
  const element = document.createElement(kind);
  element.append(text);
  return element;
};

export const renderList = ({ style, items }: ListBlock) => {
  const list = document.createElement(LIST_TAGS.get(style) ?? "ul");
  items.forEach(item => {
    const row = document.createElement("li");
    row.append(item);
    list.append(row);
  });
  return list;
};
