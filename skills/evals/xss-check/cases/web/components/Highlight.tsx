import { escapeHtml, escapeRegExp } from "../lib/html";

interface Props {
  text: string;
  term: string;
}

export const Highlight = ({ text, term }: Props) => {
  const escaped = escapeHtml(text);
  const html = term
    ? escaped.replace(
        new RegExp(escapeRegExp(escapeHtml(term)), "gi"),
        match => `<mark>${match}</mark>`
      )
    : escaped;
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};
