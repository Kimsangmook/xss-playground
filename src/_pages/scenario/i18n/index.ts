import type { Locale } from "@/shared/config";

interface IScenarioText {
  breadcrumb: string;
  pager: string;
  previous: string;
  next: string;
  lab: string;
  defense: string;
  /** 접어 둔 부가 내용의 한 줄 설명 */
  previewTitle: string;
  previewHint: string;
  embedHint: string;
}

export const SCENARIO_TEXT: Record<Locale, IScenarioText> = {
  ko: {
    breadcrumb: "현재 위치",
    pager: "다른 시나리오",
    previous: "이전 시나리오",
    next: "다음 시나리오",
    lab: "이 화면에서 해 보기",
    defense: "막는 법",
    previewTitle: "입력 미리보기",
    previewHint: "입력이 텍스트로 어떻게 보이는지 비교",
    embedHint: "이 실습을 블로그나 문서에 넣을 때",
  },
  en: {
    breadcrumb: "Breadcrumb",
    pager: "Other scenarios",
    previous: "Previous scenario",
    next: "Next scenario",
    lab: "Try it on this page",
    defense: "How to defend",
    previewTitle: "Input preview",
    previewHint: "Compare how input looks as text",
    embedHint: "For putting this demo in a blog or a doc",
  },
  ja: {
    breadcrumb: "現在の場所",
    pager: "ほかのシナリオ",
    previous: "前のシナリオ",
    next: "次のシナリオ",
    lab: "このページで試す",
    defense: "防ぎ方",
    previewTitle: "入力プレビュー",
    previewHint: "入力がテキストとしてどう見えるかを比べる",
    embedHint: "このデモをブログや文書に入れるとき",
  },
  zh: {
    breadcrumb: "当前位置",
    pager: "其他场景",
    previous: "上一个场景",
    next: "下一个场景",
    lab: "在此页面尝试",
    defense: "防护方法",
    previewTitle: "输入预览",
    previewHint: "比较输入作为文本时的显示效果",
    embedHint: "把此演示放进博客或文档时使用",
  },
};
