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
  simulator: string;
  learn: string;
  scopeTitle: string;
  scopeBody: string;
  categories: Record<Category, string>;
  surfaces: Record<Surface, string>;
  topics: Topic[];
};

export const homeDefense: Record<Locale, HomeDefenseCopy> = {
  ko: {
    simulator: "시뮬레이터에서 실행해 보기",
    learn: "XSS 학습 노트",
    scopeTitle: "테스트 권한과 범위",
    scopeBody:
      "직접 관리하거나 명시적으로 허가받은 환경에서만 테스트하세요. 격리된 개발 환경에서 테스트 계정과 가상 데이터를 사용하세요.",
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
          "편집기에서 생성한 최종 HTML에 검증된 sanitizer를 적용하고, 허용한 서식만 남는지 확인하세요.",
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
    simulator: "Run it in the simulator",
    learn: "Read the learning notes",
    scopeTitle: "Test authorization and scope",
    scopeBody:
      "Test only systems you control or have explicit permission to test. Use test accounts and synthetic data in an isolated development environment.",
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
    simulator: "シミュレーターで実行する",
    learn: "学習ノートを読む",
    scopeTitle: "テストの許可と範囲",
    scopeBody:
      "自分が管理する環境、または明示的に許可された環境だけでテストしてください。隔離された開発環境でテスト用アカウントと架空のデータを使用してください。",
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
    simulator: "在模拟器中运行",
    learn: "阅读学习笔记",
    scopeTitle: "测试授权与范围",
    scopeBody:
      "仅测试您管理或已获得明确授权的系统。请在隔离的开发环境中使用测试账号和模拟数据。",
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
