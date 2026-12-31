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
  /** 방어 방법 화면으로 가는 첫 링크 */
  defenseGuideLink: string;
  defenseLinks: { hash: string; label: string }[];
  /** 스킬 화면으로 가는 링크 */
  skillLink: string;
}

export const homeCopy: Record<Locale, IHomeCopy> = {
  ko: {
    title: "내 서비스가 XSS를 막고 있는지 확인해 보세요",
    intro:
      "댓글, 검색, 프로필처럼 내 서비스에 있는 기능을 고르면 바로 써 볼 XSS 테스트 코드를 제공합니다. 권한이 있는 개발 환경에 넣어 보고, 실행되면 방어 방법까지 이어서 확인하세요.",
    check: "내 서비스 점검하기",
    stepsTitle: "확인하는 순서",
    steps: [
      {
        title: "기능 선택",
        body: "내 서비스에 있는 기능을 선택합니다.",
      },
      {
        title: "코드 복사",
        body: "기능에 맞는 테스트 코드를 복사해 입력란에 넣습니다.",
      },
      {
        title: "실행 확인",
        body: "코드가 실행되면 안전한 확인 페이지나 그 페이지로 가는 링크가 나타납니다.",
      },
      {
        title: "방어 적용",
        body: "방어 방법대로 수정하고 같은 코드로 다시 확인합니다.",
      },
    ],
    catalogIntro:
      "카드에서 바로 코드를 복사하거나, 시나리오를 열어 삽입 위치와 방어 방법을 확인합니다.",
    search: "시나리오 검색",
    searchPlaceholder: "예: innerHTML, 리다이렉트, postMessage",
    clearSearch: "검색어 지우기",
    category: "분류",
    all: "전체",
    resultCount: "{count}개 시나리오",
    empty: "조건에 맞는 시나리오가 없습니다.",
    emptyHint: "다른 키워드로 검색하거나 분류를 바꿔 보세요.",
    reset: "초기화",
    simulator: "시뮬레이터 열기",
    scopeTitle: "테스트 권한과 범위",
    scopeBody:
      "직접 관리하거나 명시적으로 허가받은 환경에서만 테스트하세요. 격리된 개발 환경에서 테스트 계정과 더미 데이터를 사용하세요.",
    defenseTitle: "방어 방법",
    defenseIntro:
      "시나리오마다 방어 방법을 함께 정리했습니다. 전체 내용은 학습 노트에서 볼 수 있습니다.",
    defenseGuideLink: "수정 전후 코드로 보는 XSS 방어 방법",
    defenseLinks: [
      { hash: "by-output", label: "출력 위치별 방어 점검" },
      { hash: "threats", label: "XSS 위협 요약" },
      { hash: "sanitize", label: "HTML sanitize 실무 가이드" },
    ],
    skillLink: "AI 코딩 도구로 내 코드 점검하기",
  },
  en: {
    title: "Find out whether your site blocks XSS",
    intro:
      "Pick the features your site has, such as comments, search, or profiles, and get XSS test code to try on each. Run it in a development environment you’re authorized to test. If it executes, go straight to the fix.",
    check: "Check your site",
    stepsTitle: "How it works",
    steps: [
      {
        title: "Pick features",
        body: "Select the features your site has.",
      },
      {
        title: "Copy the code",
        body: "Copy the test code for each feature and paste it into that input.",
      },
      {
        title: "Confirm it ran",
        body: "If the code runs, you land on a safe confirmation page or see a link to it.",
      },
      {
        title: "Fix it",
        body: "Apply the fix, then run the same code again.",
      },
    ],
    catalogIntro:
      "Copy the code straight from a card, or open a scenario to see where to inject it and how to fix it.",
    search: "Search scenarios",
    searchPlaceholder: "e.g. innerHTML, redirect, postMessage",
    clearSearch: "Clear search",
    category: "Category",
    all: "All",
    resultCount: "{count} scenarios",
    empty: "No scenarios match your search.",
    emptyHint: "Try another keyword or a different category.",
    reset: "Reset",
    simulator: "Open the simulator",
    scopeTitle: "Authorization and scope",
    scopeBody:
      "Test only systems you control or have explicit permission to test. Use test accounts and synthetic data in an isolated development environment.",
    defenseTitle: "Defenses",
    defenseIntro:
      "Every scenario comes with its defenses. The learning notes cover the full picture.",
    defenseGuideLink: "XSS defenses with before/after code",
    defenseLinks: [
      { hash: "by-output", label: "Defense checks by output context" },
      { hash: "threats", label: "XSS threat map" },
      { hash: "sanitize", label: "Practical HTML sanitization" },
    ],
    skillLink: "Check your code with an AI coding tool",
  },
  ja: {
    title: "自分のサービスが XSS を防げているか確認しましょう",
    intro:
      "コメント、検索、プロフィールなど、サービスにある機能を選ぶと、その機能向けの XSS テストコードを表示します。テスト権限のある開発環境で試し、実行された場合は対策まで続けて確認できます。",
    check: "自分のサービスをチェック",
    stepsTitle: "確認の流れ",
    steps: [
      {
        title: "機能を選ぶ",
        body: "サービスにある機能を選びます。",
      },
      {
        title: "コードをコピー",
        body: "機能に合ったテストコードをコピーし、入力欄に貼り付けます。",
      },
      {
        title: "実行を確認",
        body: "コードが実行されると、安全な確認ページ、またはそこへのリンクが表示されます。",
      },
      {
        title: "対策を適用",
        body: "対策に沿って修正し、同じコードでもう一度確認します。",
      },
    ],
    catalogIntro:
      "カードからそのままコードをコピーするか、シナリオを開いて挿入箇所と対策を確認します。",
    search: "シナリオを検索",
    searchPlaceholder: "例: innerHTML、リダイレクト、postMessage",
    clearSearch: "検索をクリア",
    category: "カテゴリ",
    all: "すべて",
    resultCount: "{count} 件のシナリオ",
    empty: "条件に合うシナリオがありません。",
    emptyHint: "別のキーワードで検索するか、カテゴリを変えてみてください。",
    reset: "リセット",
    simulator: "シミュレーターを開く",
    scopeTitle: "テストの権限と範囲",
    scopeBody:
      "自分が管理する環境、または明示的に許可された環境だけでテストしてください。隔離された開発環境で、テスト用アカウントとダミーデータを使ってください。",
    defenseTitle: "対策",
    defenseIntro:
      "どのシナリオにも対策を載せています。全体のまとめは学習ノートで読めます。",
    defenseGuideLink: "修正前後のコードで見る XSS 対策",
    defenseLinks: [
      { hash: "by-output", label: "出力箇所ごとの対策チェック" },
      { hash: "threats", label: "XSS の主な脅威" },
      { hash: "sanitize", label: "HTML サニタイズの実務ガイド" },
    ],
    skillLink: "AI コーディングツールで自分のコードをチェックする",
  },
  zh: {
    title: "看看你的网站能不能防住 XSS",
    intro:
      "选择网站已有的功能（如评论、搜索、个人资料），即可拿到对应的 XSS 测试代码。把它放进你有权测试的开发环境；如果代码运行了，可以接着查看防御方法。",
    check: "检测我的网站",
    stepsTitle: "使用流程",
    steps: [
      { title: "选择功能", body: "选择网站中已有的功能。" },
      { title: "复制代码", body: "复制与功能对应的测试代码，粘贴到输入框。" },
      {
        title: "确认运行",
        body: "代码运行后，会跳转到安全的确认页面，或出现指向该页面的链接。",
      },
      { title: "修复漏洞", body: "按防御方法修复，再用同一段代码复测。" },
    ],
    catalogIntro:
      "可以直接在卡片上复制代码，也可以打开场景查看插入位置和防御方法。",
    search: "搜索场景",
    searchPlaceholder: "例如：innerHTML、重定向、postMessage",
    clearSearch: "清空搜索",
    category: "分类",
    all: "全部",
    resultCount: "{count} 个场景",
    empty: "没有符合条件的场景。",
    emptyHint: "换个关键词，或切换分类试试。",
    reset: "重置",
    simulator: "打开模拟器",
    scopeTitle: "测试授权与范围",
    scopeBody:
      "只测试你自己管理或已获得明确授权的系统。请在隔离的开发环境中使用测试账号和假数据。",
    defenseTitle: "防御方法",
    defenseIntro: "每个场景都附有防御方法。完整内容见学习笔记。",
    defenseGuideLink: "用修复前后代码看 XSS 防御方法",
    defenseLinks: [
      { hash: "by-output", label: "按输出位置检查防御" },
      { hash: "threats", label: "XSS 主要威胁" },
      { hash: "sanitize", label: "HTML 净化实践指南" },
    ],
    skillLink: "用 AI 编程工具检查自己的代码",
  },
};
