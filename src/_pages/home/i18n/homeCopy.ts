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
  simulator: string;
  scopeTitle: string;
  scopeBody: string;
  defenseTitle: string;
  defenseIntro: string;
  /** 학습 노트의 해당 구역으로 가는 링크. hash는 학습 노트의 id와 같다. */
  defenseLinks: { hash: string; label: string }[];
  /** 스킬 화면으로 가는 링크 */
  skillLink: string;
}

export const homeCopy: Record<Locale, IHomeCopy> = {
  ko: {
    title: "XSS 테스트 코드를 복사해 내 프로젝트에서 실행해 봅니다",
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
    simulator: "시뮬레이터 열기",
    scopeTitle: "테스트 권한과 범위",
    scopeBody:
      "직접 관리하거나 명시적으로 허가받은 환경에서만 테스트하세요. 격리된 개발 환경에서 테스트 계정과 가상 데이터를 사용하세요.",
    defenseTitle: "막는 법",
    defenseIntro:
      "시나리오마다 막는 법이 함께 있습니다. 전체 정리는 학습 노트에서 읽을 수 있습니다.",
    defenseLinks: [
      { hash: "by-output", label: "출력 자리별 방어 점검" },
      { hash: "threats", label: "XSS 위협 요약" },
      { hash: "sanitize", label: "HTML sanitize 실무 가이드" },
    ],
    skillLink: "AI 코딩 도구로 내 코드 점검하기",
  },
  en: {
    title: "Copy an XSS test code and run it in your own project",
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
    simulator: "Open the simulator",
    scopeTitle: "Test authorization and scope",
    scopeBody:
      "Test only systems you control or have explicit permission to test. Use test accounts and synthetic data in an isolated development environment.",
    defenseTitle: "How to defend",
    defenseIntro:
      "Every scenario comes with how to defend against it. The learning notes cover the whole picture.",
    defenseLinks: [
      { hash: "by-output", label: "Defense checks by output position" },
      { hash: "threats", label: "XSS threat map" },
      { hash: "sanitize", label: "Practical Sanitization" },
    ],
    skillLink: "Check your code with an AI coding tool",
  },
  ja: {
    title: "XSS テストコードをコピーして、自分のプロジェクトで実行します",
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
    simulator: "シミュレーターを開く",
    scopeTitle: "テストの許可と範囲",
    scopeBody:
      "自分が管理する環境、または明示的に許可された環境だけでテストしてください。隔離された開発環境でテスト用アカウントと架空のデータを使用してください。",
    defenseTitle: "防ぎ方",
    defenseIntro:
      "どのシナリオにも防ぎ方があります。全体のまとめは学習ノートで読めます。",
    defenseLinks: [
      { hash: "by-output", label: "出力場所ごとの防御チェック" },
      { hash: "threats", label: "XSS の主な脅威" },
      { hash: "sanitize", label: "HTML サニタイズの実務ガイド" },
    ],
    skillLink: "AI コーディングツールで自分のコードをチェックする",
  },
  zh: {
    title: "复制 XSS 测试代码，在您自己的项目中运行",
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
    simulator: "打开模拟器",
    scopeTitle: "测试授权与范围",
    scopeBody:
      "仅测试您管理或已获得明确授权的系统。请在隔离的开发环境中使用测试账号和模拟数据。",
    defenseTitle: "防护方法",
    defenseIntro: "每个场景都附有防护方法。完整的整理请阅读学习笔记。",
    defenseLinks: [
      { hash: "by-output", label: "按输出位置检查防护" },
      { hash: "threats", label: "XSS 主要威胁" },
      { hash: "sanitize", label: "HTML 净化实践指南" },
    ],
    skillLink: "用 AI 编程工具检查自己的代码",
  },
};
