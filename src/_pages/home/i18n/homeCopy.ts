import type { Locale } from "@/shared/config";

interface IHomeCopy {
  title: string;
  intro: string;
  /** 점검 화면으로 가는 단추 */
  check: string;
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
    title: "내 서비스가 XSS를 막고 있는지 확인해 보세요",
    intro:
      "댓글, 검색, 프로필처럼 내 서비스에 있는 기능을 고르면 넣어 볼 XSS 테스트 코드를 드립니다. 권한이 있는 개발 환경에 넣고, 실행되면 막는 법까지 이어서 확인합니다.",
    check: "내 서비스 점검하기",
    stepsTitle: "확인하는 순서",
    steps: [
      {
        title: "기능 고르기",
        body: "내 서비스에 있는 기능을 고릅니다.",
      },
      {
        title: "코드 복사",
        body: "기능에 맞는 테스트 코드를 복사해 입력 자리에 넣습니다.",
      },
      {
        title: "실행 확인",
        body: "코드가 실행되면 안전한 확인 화면이나 그곳으로 가는 링크가 나타납니다.",
      },
      {
        title: "방어 적용",
        body: "막는 법대로 고치고 같은 코드로 다시 확인합니다.",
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
    title: "Find out whether your site blocks XSS",
    intro:
      "Pick the features your site has, such as comments, search, or profiles, and get the XSS test code to try. Use it in a development environment you are authorized to test. If it runs, go straight to the fix.",
    check: "Check your site",
    stepsTitle: "How it works",
    steps: [
      {
        title: "Pick features",
        body: "Select the features your site has.",
      },
      {
        title: "Copy the code",
        body: "Copy the test code for each feature and enter it there.",
      },
      {
        title: "Confirm it ran",
        body: "If the code runs, you see a safe confirmation page or a link to it.",
      },
      {
        title: "Apply the defense",
        body: "Apply the fix, then try the same code again.",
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
    title: "自分のサービスが XSS を防げているか確認しましょう",
    intro:
      "コメント、検索、プロフィールなど、サービスにある機能を選ぶと、試す XSS テストコードを表示します。テストの権限がある開発環境に入れ、実行されたら防ぎ方まで続けて確認できます。",
    check: "自分のサービスをチェック",
    stepsTitle: "確認の流れ",
    steps: [
      {
        title: "機能を選ぶ",
        body: "サービスにある機能を選びます。",
      },
      {
        title: "コードをコピー",
        body: "機能に合うテストコードをコピーし、入力欄に入れます。",
      },
      {
        title: "実行を確認",
        body: "コードが実行されると、安全な確認ページか、そこへのリンクが現れます。",
      },
      {
        title: "防御を適用",
        body: "防ぎ方に沿って直し、同じコードでもう一度確認します。",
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
    title: "看看您的网站能否防住 XSS",
    intro:
      "选择网站中已有的功能，例如评论、搜索、个人资料，即可获得要尝试的 XSS 测试代码。请放入您有权测试的开发环境；如果代码运行，可继续查看防护方法。",
    check: "检查我的网站",
    stepsTitle: "确认流程",
    steps: [
      { title: "选择功能", body: "选择网站中已有的功能。" },
      { title: "复制代码", body: "复制与功能对应的测试代码，放入输入位置。" },
      {
        title: "确认运行",
        body: "代码运行后，会出现安全的确认页面或通往该页面的链接。",
      },
      { title: "应用防护", body: "按防护方法修复，再用相同的代码确认。" },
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
