import type { Locale } from "@/shared/config";

type Category = "encoding" | "validation" | "isolation";
type Surface = "html" | "dom" | "url" | "iframe";

type Topic = {
  category: Category;
  surface: Surface;
  title: string;
  check: string;
};

type HomeDefenseCopy = {
  title: string;
  intro: string;
  simulator: string;
  learn: string;
  browse: string;
  flowTitle: string;
  flowSteps: { title: string; body: string }[];
  expectedResult: string;
  scopeTitle: string;
  scopeBody: string;
  catalogTitle: string;
  catalogIntro: string;
  search: string;
  category: string;
  surface: string;
  all: string;
  resultCount: string;
  empty: string;
  reset: string;
  categories: Record<Category, string>;
  surfaces: Record<Surface, string>;
  topics: Topic[];
};

export const homeDefense: Record<Locale, HomeDefenseCopy> = {
  ko: {
    title: "입력에서 렌더링까지, XSS 흐름을 따라가세요",
    intro:
      "사용자 데이터가 브라우저에서 해석되는 지점을 찾고, 출력 맥락에 맞는 방어를 확인하세요.",
    simulator: "흐름 시뮬레이터 열기",
    learn: "XSS 학습 노트",
    browse: "방어 시나리오 보기",
    flowTitle: "저장형 XSS의 데이터 흐름",
    flowSteps: [
      { title: "입력", body: "사용자가 댓글에 텍스트를 입력합니다." },
      { title: "저장", body: "앱이 입력을 데이터로 저장합니다." },
      { title: "렌더링", body: "다른 사용자가 댓글을 조회합니다." },
      { title: "결과", body: "브라우저가 댓글을 텍스트로 표시합니다." },
    ],
    expectedResult:
      "일반 텍스트 필드에서는 태그처럼 보이는 문자도 그대로 표시되어야 합니다.",
    scopeTitle: "테스트 권한과 범위",
    scopeBody:
      "직접 관리하거나 명시적으로 허가받은 환경에서만 테스트하세요. 격리된 개발 환경에서 테스트 계정과 가상 데이터를 사용하세요.",
    catalogTitle: "방어 시나리오",
    catalogIntro:
      "렌더링 위치와 방어 방식으로 필터링하고, 각 위치에서 기대하는 동작을 확인하세요.",
    search: "방어 시나리오 검색",
    category: "방어 방식",
    surface: "렌더링 위치",
    all: "전체",
    resultCount: "{count}개 결과",
    empty: "조건에 맞는 방어 시나리오가 없습니다.",
    reset: "검색과 필터 초기화",
    categories: {
      encoding: "출력 처리",
      validation: "입력 검증",
      isolation: "격리",
    },
    surfaces: { html: "HTML", dom: "DOM", url: "URL", iframe: "iframe" },
    topics: [
      {
        category: "encoding",
        surface: "html",
        title: "저장된 댓글",
        check:
          "댓글 본문을 자동 이스케이프하는 텍스트 슬롯에 출력합니다. 태그처럼 보이는 입력도 문자로 표시되는지 확인하세요.",
      },
      {
        category: "encoding",
        surface: "html",
        title: "서식 있는 글",
        check:
          "편집기에서 생성한 최종 HTML에 검증된 세정기를 적용하고, 허용한 서식만 남는지 확인하세요.",
      },
      {
        category: "encoding",
        surface: "dom",
        title: "실시간 검색 미리보기",
        check:
          "검색어를 textContent로 표시하고, 미리보기의 DOM 구조가 입력에 따라 바뀌지 않는지 확인하세요.",
      },
      {
        category: "validation",
        surface: "url",
        title: "사용자가 등록한 링크",
        check:
          "URL을 파싱한 뒤 정책에서 허용한 프로토콜과 필요한 경우 호스트를 확인하세요.",
      },
      {
        category: "isolation",
        surface: "iframe",
        title: "외부 콘텐츠 임베드",
        check:
          "허용된 출처를 사용하고, 콘텐츠에 필요한 권한만 sandbox로 부여하세요.",
      },
      {
        category: "validation",
        surface: "dom",
        title: "프레임 메시지 수신",
        check:
          "메시지의 출처와 데이터 구조를 검증한 뒤, 승인된 데이터만 텍스트로 표시하세요.",
      },
    ],
  },
  en: {
    title: "Trace XSS from input to rendering",
    intro:
      "Follow user data through your app to see where the browser interprets it and which defenses fit that context.",
    simulator: "Open the flow simulator",
    learn: "Read the learning notes",
    browse: "Browse defense scenarios",
    flowTitle: "How data moves in stored XSS",
    flowSteps: [
      { title: "Input", body: "A user enters text in a comment." },
      { title: "Storage", body: "The app stores the input as data." },
      { title: "Rendering", body: "Another user opens the comment." },
      { title: "Outcome", body: "The browser displays the comment as text." },
    ],
    expectedResult:
      "In a plain-text field, even characters that resemble tags should appear as text.",
    scopeTitle: "Test authorization and scope",
    scopeBody:
      "Test only systems you control or have explicit permission to test. Use test accounts and synthetic data in an isolated development environment.",
    catalogTitle: "Defense scenarios",
    catalogIntro:
      "Filter by browser surface or defense to find the behavior you should verify.",
    search: "Search defense scenarios",
    category: "Defense",
    surface: "Surface",
    all: "All",
    resultCount: "{count} results",
    empty: "No defense scenarios match your filters.",
    reset: "Clear search and filters",
    categories: {
      encoding: "Output handling",
      validation: "Input validation",
      isolation: "Isolation",
    },
    surfaces: { html: "HTML", dom: "DOM", url: "URL", iframe: "iframe" },
    topics: [
      {
        category: "encoding",
        surface: "html",
        title: "Stored comments",
        check:
          "Render comment bodies in an auto-escaped text slot. Verify that tag-like text appears literally.",
      },
      {
        category: "encoding",
        surface: "html",
        title: "Rich-text posts",
        check:
          "Apply a maintained sanitizer to the final HTML from the editor and verify that it preserves only the formatting you allow.",
      },
      {
        category: "encoding",
        surface: "dom",
        title: "Live search previews",
        check:
          "Display search terms using textContent and verify that input leaves the preview’s element structure intact.",
      },
      {
        category: "validation",
        surface: "url",
        title: "User-submitted links",
        check:
          "Parse each link, then validate its protocol and any required host against your policy.",
      },
      {
        category: "isolation",
        surface: "iframe",
        title: "Third-party embeds",
        check:
          "Use approved origins and grant only the sandbox permissions the embedded content needs.",
      },
      {
        category: "validation",
        surface: "dom",
        title: "Messages from another frame",
        check:
          "Validate the origin and shape of each message, then render approved data as text.",
      },
    ],
  },
  ja: {
    title: "入力から描画まで、XSS の流れをたどる",
    intro:
      "ユーザーデータがブラウザーで解釈される箇所を見つけ、出力コンテキストに合った対策を確認できます。",
    simulator: "フローシミュレーターを開く",
    learn: "学習ノートを読む",
    browse: "対策シナリオを見る",
    flowTitle: "蓄積型 XSS でのデータの流れ",
    flowSteps: [
      { title: "入力", body: "ユーザーがコメント欄に文字を入力します。" },
      { title: "保存", body: "アプリが入力をデータとして保存します。" },
      { title: "描画", body: "別のユーザーがコメントを開きます。" },
      {
        title: "結果",
        body: "ブラウザーがコメントをテキストとして表示します。",
      },
    ],
    expectedResult:
      "プレーンテキスト欄では、タグのような文字列もそのまま表示されることが期待されます。",
    scopeTitle: "テストの許可と範囲",
    scopeBody:
      "自分が管理する環境、または明示的に許可された環境だけでテストしてください。隔離された開発環境でテスト用アカウントと架空のデータを使用してください。",
    catalogTitle: "対策シナリオ",
    catalogIntro: "描画箇所や対策で絞り込み、確認すべき動作を見つけましょう。",
    search: "対策シナリオを検索",
    category: "対策",
    surface: "描画箇所",
    all: "すべて",
    resultCount: "{count} 件",
    empty: "条件に一致する対策シナリオがありません。",
    reset: "検索とフィルターをリセット",
    categories: {
      encoding: "出力処理",
      validation: "入力検証",
      isolation: "隔離",
    },
    surfaces: { html: "HTML", dom: "DOM", url: "URL", iframe: "iframe" },
    topics: [
      {
        category: "encoding",
        surface: "html",
        title: "保存されたコメント",
        check:
          "本文を自動エスケープが有効なテキスト欄に表示し、タグに見える文字列がそのまま表示されることを確認します。",
      },
      {
        category: "encoding",
        surface: "html",
        title: "リッチテキストの投稿",
        check:
          "エディターの最終 HTML を保守されているサニタイザーで処理し、許可した書式だけが残ることを確認します。",
      },
      {
        category: "encoding",
        surface: "dom",
        title: "検索語のライブプレビュー",
        check:
          "検索語を textContent で表示し、入力によってプレビュー内の要素構造が変わらないことを確認します。",
      },
      {
        category: "validation",
        surface: "url",
        title: "ユーザーが入力したリンク",
        check:
          "URL を解析し、プロトコルと必要に応じてホストがポリシーで許可されていることを確認します。",
      },
      {
        category: "isolation",
        surface: "iframe",
        title: "外部コンテンツの埋め込み",
        check:
          "許可済みのオリジンを使い、埋め込み先に必要な sandbox 権限だけを付与します。",
      },
      {
        category: "validation",
        surface: "dom",
        title: "別フレームからのメッセージ",
        check:
          "メッセージのオリジンとデータ構造を検証し、受け入れたデータをテキストとして表示します。",
      },
    ],
  },
  zh: {
    title: "从输入到渲染，追踪 XSS 的数据流",
    intro: "了解浏览器在哪里解析用户数据，以及各个输出上下文适合采用哪些防护。",
    simulator: "打开流程模拟器",
    learn: "阅读学习笔记",
    browse: "浏览防护场景",
    flowTitle: "存储型 XSS 的数据流",
    flowSteps: [
      { title: "输入", body: "用户在评论框中输入文本。" },
      { title: "存储", body: "应用将输入存为数据。" },
      { title: "渲染", body: "另一位用户打开这条评论。" },
      { title: "结果", body: "浏览器将评论显示为文本。" },
    ],
    expectedResult: "在纯文本字段中，看似标签的字符也应原样显示。",
    scopeTitle: "测试授权与范围",
    scopeBody:
      "仅测试您管理或已获得明确授权的系统。请在隔离的开发环境中使用测试账号和模拟数据。",
    catalogTitle: "防护场景",
    catalogIntro: "按渲染位置或防护方式筛选，了解每个场景应验证的行为。",
    search: "搜索防护场景",
    category: "防护方式",
    surface: "渲染位置",
    all: "全部",
    resultCount: "{count} 条结果",
    empty: "没有符合筛选条件的防护场景。",
    reset: "清除搜索和筛选",
    categories: {
      encoding: "输出处理",
      validation: "输入验证",
      isolation: "隔离",
    },
    surfaces: { html: "HTML", dom: "DOM", url: "URL", iframe: "iframe" },
    topics: [
      {
        category: "encoding",
        surface: "html",
        title: "已存储的评论",
        check:
          "在自动转义的文本位置渲染评论正文，确认类似标签的文本会原样显示。",
      },
      {
        category: "encoding",
        surface: "html",
        title: "富文本帖子",
        check:
          "用持续维护的净化器处理编辑器生成的最终 HTML，确认仅保留允许的格式。",
      },
      {
        category: "encoding",
        surface: "dom",
        title: "实时搜索预览",
        check:
          "通过 textContent 显示搜索词，确认用户输入不会改变预览中的元素结构。",
      },
      {
        category: "validation",
        surface: "url",
        title: "用户提交的链接",
        check: "先解析链接，再按策略校验协议和需要限制的主机名。",
      },
      {
        category: "isolation",
        surface: "iframe",
        title: "第三方嵌入内容",
        check: "使用已批准的来源，仅授予嵌入内容所需的 sandbox 权限。",
      },
      {
        category: "validation",
        surface: "dom",
        title: "来自其他框架的消息",
        check: "验证消息来源和数据结构，再将通过验证的数据渲染为文本。",
      },
    ],
  },
};
