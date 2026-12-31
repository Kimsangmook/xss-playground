import { htmlLanguage } from "@codemirror/lang-html";
import { javascriptLanguage, jsxLanguage } from "@codemirror/lang-javascript";
import { highlightTree, tagHighlighter, tags } from "@lezer/highlight";

/** 편집기와 읽기 전용 코드가 함께 쓰는 색 구분. 색은 Editor.module.css에 있다. */
export const codeHighlighter = tagHighlighter([
  { tag: tags.tagName, class: "tok-tag" },
  { tag: tags.attributeName, class: "tok-attr" },
  { tag: [tags.string, tags.attributeValue], class: "tok-string" },
  { tag: tags.keyword, class: "tok-keyword" },
  { tag: [tags.number, tags.bool, tags.null], class: "tok-number" },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.propertyName),
      tags.function(tags.definition(tags.variableName)),
    ],
    class: "tok-function",
  },
  { tag: [tags.variableName, tags.propertyName], class: "tok-attr" },
  { tag: tags.comment, class: "tok-comment" },
  {
    tag: [tags.angleBracket, tags.punctuation, tags.operator],
    class: "tok-punctuation",
  },
]);

export interface IToken {
  from: number;
  to: number;
  className: string;
}

/** 색을 나눌 때 읽는 문법. text는 색 없이 둔다. */
export type TSyntax = "html" | "javascript" | "jsx" | "text";

const PARSERS = {
  html: htmlLanguage.parser,
  javascript: javascriptLanguage.parser,
  jsx: jsxLanguage.parser,
};

/** 코드를 읽어 색을 넣을 범위를 찾는다. HTML은 그 안의 script, style도 읽는다. */
export const tokenize = (code: string, syntax: TSyntax = "html"): IToken[] => {
  if (syntax === "text") return [];
  const tokens: IToken[] = [];
  highlightTree(
    PARSERS[syntax].parse(code),
    codeHighlighter,
    (from, to, className) => tokens.push({ from, to, className })
  );
  return tokens;
};
