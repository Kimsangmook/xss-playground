import type { ISourceSegment } from "../model/types";

/** 소스 조각을 한 글로 잇고, 입력이 들어간 자리를 범위로 바꾼다. */
export const joinSource = (segments: ISourceSegment[]) => {
  const marks: { from: number; to: number }[] = [];
  let code = "";
  for (const { text, mark } of segments) {
    if (mark) marks.push({ from: code.length, to: code.length + text.length });
    code += text;
  }
  return { code, marks };
};
