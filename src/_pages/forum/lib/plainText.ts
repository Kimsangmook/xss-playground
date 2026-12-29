/**
 * GitHub 글은 고치지 않고, 화면에 보여 줄 때만 마크다운 기호를 걷어 낸다.
 * 결과는 언제나 글자로만 출력하므로 여기서 HTML을 만들지 않는다.
 */

/** 제목 앞의 "[Discussion]" 같은 분류 표시를 뗀다. */
export const cleanIssueTitle = (title: string) =>
  title.replace(/^(\s*\[[^\]]+\])+\s*/, "").trim() || title.trim();

/** 마크다운 본문을 한 줄 요약으로 바꾼다. */
export const summarizeMarkdown = (markdown: string, max: number) => {
  const text = markdown
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```[\s\S]*?(```|$)/g, " ")
    // 제목 줄은 내용이 아니라 구역 이름이라 통째로 뺀다.
    .replace(/^\s{0,3}#{1,6}\s.*$/gm, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?/gm, "")
    .replace(/^\s*>+\s?/gm, "")
    .replace(/(\*\*|__|~~|`)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
};
