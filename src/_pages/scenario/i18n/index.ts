import type { Locale } from "@/shared/config";

interface IScenarioText {
  breadcrumb: string;
  pager: string;
  previous: string;
  next: string;
  lab: string;
  defense: string;
  /** 방어 방법 화면의 맞는 구역으로 가는 링크 */
  defenseGuide: string;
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
    lab: "이 페이지에서 실습하기",
    defense: "방어 방법",
    defenseGuide: "방어 방법 가이드에서 수정 전후 코드와 주의점 보기",
    previewTitle: "입력 미리보기",
    previewHint: "입력이 텍스트로 어떻게 보이는지 비교",
    embedHint: "이 실습을 블로그나 문서에 임베드할 때",
  },
  en: {
    breadcrumb: "Breadcrumb",
    pager: "Other scenarios",
    previous: "Previous scenario",
    next: "Next scenario",
    lab: "Try it here",
    defense: "Defenses",
    defenseGuide: "See before/after code and pitfalls in the defense guide",
    previewTitle: "Input preview",
    previewHint: "See how your input renders as text",
    embedHint: "Embed this demo in a blog post or doc",
  },
  ja: {
    breadcrumb: "パンくずリスト",
    pager: "ほかのシナリオ",
    previous: "前のシナリオ",
    next: "次のシナリオ",
    lab: "このページで試す",
    defense: "対策",
    defenseGuide: "対策ガイドで修正前後のコードと注意点を見る",
    previewTitle: "入力プレビュー",
    previewHint: "入力がテキストとしてどう表示されるかを比較",
    embedHint: "このデモをブログやドキュメントに埋め込む場合",
  },
  zh: {
    breadcrumb: "当前位置",
    pager: "其他场景",
    previous: "上一个场景",
    next: "下一个场景",
    lab: "在本页试一试",
    defense: "防御方法",
    defenseGuide: "在防御指南中查看修复前后代码和注意事项",
    previewTitle: "输入预览",
    previewHint: "对比输入作为文本时的显示效果",
    embedHint: "把这个演示嵌入博客或文档",
  },
};
