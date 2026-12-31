import type { Locale } from "@/shared/config";

interface ISearchI18n {
  open: string;
  placeholder: string;
  clear: string;
  results: string;
  count: string;
  empty: string;
  emptyHint: string;
  move: string;
  go: string;
  close: string;
}

export const SEARCH_I18N: Record<Locale, ISearchI18n> = {
  ko: {
    open: "시나리오 검색",
    placeholder: "이름, 분류, 키워드로 검색",
    clear: "검색어 지우기",
    results: "검색 결과",
    count: "{count}개 시나리오",
    empty: "일치하는 시나리오가 없습니다.",
    emptyHint: "innerHTML, 리다이렉트처럼 다른 키워드로 검색해 보세요.",
    move: "이동",
    go: "열기",
    close: "닫기",
  },
  en: {
    open: "Search scenarios",
    placeholder: "Find by name, category, or keyword",
    clear: "Clear search",
    results: "Search results",
    count: "{count} scenarios",
    empty: "No scenarios match.",
    emptyHint: "Try another keyword, such as innerHTML or redirect.",
    move: "Navigate",
    go: "Open",
    close: "Close",
  },
  ja: {
    open: "シナリオを検索",
    placeholder: "名前、カテゴリ、キーワードで検索",
    clear: "検索をクリア",
    results: "検索結果",
    count: "{count} 件のシナリオ",
    empty: "一致するシナリオがありません。",
    emptyHint: "innerHTML やリダイレクトなど、別のキーワードで試してください。",
    move: "移動",
    go: "開く",
    close: "閉じる",
  },
  zh: {
    open: "搜索场景",
    placeholder: "按名称、分类或关键词查找",
    clear: "清空搜索",
    results: "搜索结果",
    count: "{count} 个场景",
    empty: "没有匹配的场景。",
    emptyHint: "换个关键词试试，例如 innerHTML 或重定向。",
    move: "选择",
    go: "打开",
    close: "关闭",
  },
};
