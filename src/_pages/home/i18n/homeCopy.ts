import type { Locale } from "@/shared/config";

interface IHomeCopy {
  title: string;
  intro: string;
  pick: string;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  catalogIntro: string;
  search: string;
  searchPlaceholder: string;
  clearSearch: string;
  category: string;
  all: string;
  resultCount: string;
  empty: string;
  emptyHint: string;
  reset: string;
  defenseTitle: string;
  defenseIntro: string;
}

export const homeCopy: Record<Locale, IHomeCopy> = {
  ko: {
    title: "테스트 코드를 복사해 내 프로젝트에서 실행해 봅니다",
    intro:
      "시나리오를 골라 코드를 복사하고, 권한이 있는 개발 환경에 넣습니다. 코드가 실행되면 안전한 확인 화면으로 이동해 어디서 실행됐는지 알려 줍니다.",
    pick: "시나리오 고르기",
    stepsTitle: "확인하는 순서",
    steps: [
      {
        title: "시나리오 고르기",
        body: "입력이 출력되는 자리에 맞는 시나리오를 찾습니다.",
      },
      {
        title: "코드 복사",
        body: "테스트 코드를 복사해 내 프로젝트의 입력 자리에 넣습니다.",
      },
      {
        title: "실행 확인",
        body: "코드가 실행되면 확인 화면에 도착합니다.",
      },
      {
        title: "방어 적용",
        body: "시나리오의 방어 방법을 적용하고 다시 확인합니다.",
      },
    ],
    catalogIntro:
      "카드에서 바로 코드를 복사하거나, 시나리오를 열어 넣을 곳과 방어 방법을 확인합니다.",
    search: "시나리오 검색",
    searchPlaceholder: "예: innerHTML, 리다이렉트, postMessage",
    clearSearch: "검색어 지우기",
    category: "분류",
    all: "전체",
    resultCount: "{count}개 시나리오",
    empty: "조건에 맞는 시나리오가 없습니다.",
    emptyHint: "다른 낱말로 찾거나 분류를 바꿔 보세요.",
    reset: "초기화",
    defenseTitle: "출력 자리별 방어 점검",
    defenseIntro: "입력이 출력되는 자리마다 확인할 동작입니다.",
  },
  en: {
    title: "Copy a test code and run it in your own project",
    intro:
      "Pick a scenario, copy its code, and place it in a development environment you are authorized to test. If the code runs, you land on a safe confirmation page that shows where it ran.",
    pick: "Choose a scenario",
    stepsTitle: "How it works",
    steps: [
      {
        title: "Choose a scenario",
        body: "Find the scenario that matches where your page outputs input.",
      },
      {
        title: "Copy the code",
        body: "Copy the test code and put it where your project takes input.",
      },
      {
        title: "Confirm it ran",
        body: "If the code runs, you arrive at the confirmation page.",
      },
      {
        title: "Apply the defense",
        body: "Apply the scenario’s defense and test again.",
      },
    ],
    catalogIntro:
      "Copy the code straight from a card, or open a scenario to see where to put it and how to defend.",
    search: "Search scenarios",
    searchPlaceholder: "e.g. innerHTML, redirect, postMessage",
    clearSearch: "Clear search",
    category: "Category",
    all: "All",
    resultCount: "{count} scenarios",
    empty: "No scenarios match your search.",
    emptyHint: "Try another word or a different category.",
    reset: "Reset",
    defenseTitle: "Defense checks by output position",
    defenseIntro: "What to verify at each place where input is output.",
  },
  ja: {
    title: "テストコードをコピーして、自分のプロジェクトで実行します",
    intro:
      "シナリオを選んでコードをコピーし、テストの権限がある開発環境に入れます。コードが実行されると安全な確認ページに移動し、どこで実行されたかを表示します。",
    pick: "シナリオを選ぶ",
    stepsTitle: "確認の流れ",
    steps: [
      {
        title: "シナリオを選ぶ",
        body: "入力が出力される場所に合うシナリオを探します。",
      },
      {
        title: "コードをコピー",
        body: "テストコードをコピーし、プロジェクトの入力欄に入れます。",
      },
      {
        title: "実行を確認",
        body: "コードが実行されると確認ページに到着します。",
      },
      {
        title: "防御を適用",
        body: "シナリオの防御方法を適用し、もう一度確認します。",
      },
    ],
    catalogIntro:
      "カードからそのままコードをコピーするか、シナリオを開いて入れる場所と防御方法を確認します。",
    search: "シナリオを検索",
    searchPlaceholder: "例: innerHTML、リダイレクト、postMessage",
    clearSearch: "検索語を消す",
    category: "分類",
    all: "すべて",
    resultCount: "{count} 件のシナリオ",
    empty: "条件に合うシナリオがありません。",
    emptyHint: "別の言葉で探すか、分類を変えてみてください。",
    reset: "リセット",
    defenseTitle: "出力場所ごとの防御チェック",
    defenseIntro: "入力が出力される場所ごとに確認する動作です。",
  },
  zh: {
    title: "复制测试代码，在您自己的项目中运行",
    intro:
      "选择场景并复制代码，放入您有权测试的开发环境。代码运行后会跳转到安全的确认页面，并显示运行位置。",
    pick: "选择场景",
    stepsTitle: "确认流程",
    steps: [
      { title: "选择场景", body: "找到与输入输出位置相符的场景。" },
      { title: "复制代码", body: "复制测试代码，放入项目的输入位置。" },
      { title: "确认运行", body: "代码运行后会到达确认页面。" },
      { title: "应用防护", body: "应用该场景的防护方法并再次确认。" },
    ],
    catalogIntro: "可直接从卡片复制代码，或打开场景查看放置位置和防护方法。",
    search: "搜索场景",
    searchPlaceholder: "例如：innerHTML、重定向、postMessage",
    clearSearch: "清除搜索词",
    category: "分类",
    all: "全部",
    resultCount: "{count} 个场景",
    empty: "没有符合条件的场景。",
    emptyHint: "请换一个词，或切换分类。",
    reset: "重置",
    defenseTitle: "按输出位置检查防护",
    defenseIntro: "在每个输出输入内容的位置应确认的行为。",
  },
};
