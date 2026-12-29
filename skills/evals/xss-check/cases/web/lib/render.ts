import DOMPurify from "dompurify";
import { marked } from "marked";

export const renderChangelog = (markdown: string) =>
  DOMPurify.sanitize(marked.parse(markdown) as string);

export const renderNote = (markdown: string) => {
  const clean = DOMPurify.sanitize(marked.parse(markdown) as string);
  return clean.replace(
    /\{\{image:([^}]+)\}\}/g,
    '<img class="inline" src="$1" alt="">'
  );
};
