import type { IDictionary } from "./types";

export const ja: IDictionary = {
  site: {
    name: "XSS Playground",
    tagline: "コピーして試せる XSS シナリオ集",
    description:
      "権限のあるサービスで script タグ、イベントハンドラ、javascript: URL、DOM sink、iframe 埋め込み、postMessage のリスクを確認するための公開テストプレイグラウンドです。",
    keywords: [
      "XSS テスト",
      "iframe セキュリティ",
      "Web セキュリティ",
      "postMessage 検証",
      "CSP",
      "sandbox",
      "DOM XSS",
      "セキュリティ研修",
    ],
  },
  nav: {
    home: "ホーム",
    simulator: "シミュレーター",
    examples: "Examples",
    learn: "学習ノート",
    forum: "フォーラム",
    github: "GitHub",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
  },
  home: {
    quickStartEyebrow: "30秒 XSS チェック",
    quickStartHeading: "コピーして自分のテストページに貼り付け、結果を確認",
    quickStartBody:
      "セットアップなしで HTML payload または iframe スニペットをコピーできます。自分が管理する、またはテスト権限のある dev / staging 画面に貼り付け、実際のブラウザ描画とブロックポリシーを確認してください。",
    quickStartSteps: [
      {
        title: "1. テストを選ぶ",
        body: "エディタ、プロフィール、DOM 画面、iframe messaging など実際の入力箇所に近いシナリオを選びます。",
      },
      {
        title: "2. コピーして貼る",
        body: "カードの payload または iframe スニペットをコピーし、権限のあるテストページに保存します。",
      },
      {
        title: "3. 結果を判定",
        body: "実行やブラウザ効果が発生すれば危険信号です。コードが文字列として表示されるか、ポリシーでブロックされれば期待どおりです。",
      },
    ],
    browseScenarios: "コピーできるシナリオを見る",
    openSimulator: "フローシミュレーターを開く",
    resultRule:
      "判定基準: 実行・イベント発生 = 危険信号 · テキスト表示またはポリシーブロック = 期待結果",
    copyReadyLabel: "すぐコピーしてテスト",
    openDetails: "詳細とバリエーションを見る",
    aboutHeading: "About",
    aboutBody: [
      "フロントエンド開発者の Sangmook Kim です。このサイトは特定サービス専用の PoC ではなく、自分が権限を持つ Web サービスの XSS 対策を確認するための公開プレイグラウンドです。",
      "各シナリオは、script タグ、イベントハンドラ属性、javascript: URL、DOM sink、埋め込み iframe、親ページとのメッセージ通信など、実サービスで見落としやすい攻撃面を小さなテストページとして再現します。",
      "シナリオカードまたは詳細ページから HTML payload または iframe コードをコピーし、自分のプロジェクトに貼り付けてレンダリング結果とブラウザの挙動を確認してください。",
    ],
    contact: "問い合わせ",
    intentHeading: "プロジェクトの意図",
    intentBody: [
      "XSS 対策は HTML フィルタの名前や 1 行のフィルタだけでは完了しません。iframe、メッセージ、権限プロンプト、自動リクエスト、偽 UI が実際のブラウザでどこまで動くかを確認する必要があります。",
      "このサイトは攻撃自動化ツールではなく、開発者やセキュリティ担当者が権限のあるサービスのレンダリングポリシーを再現可能な形で確認するためのチェックリストです。",
      "すべてのスニペットは dev / staging 環境にコピーして使う前提です。HTML payload が実行されたり iframe シナリオが動作すれば調査すべきサインであり、ブロックされればどのポリシーが止めたか記録できます。",
    ],
    threatsHeading: "XSS 脅威マップ",
    threatsIntro:
      "Hacker101 CTF の XSS Playground 分類と PortSwigger Web Security Academy のガイドを参考に、このプロジェクトで確認すべきリスクを整理しています。",
    threats: [
      {
        title: "Reflected XSS",
        body: "クエリ、検索語、エラーメッセージなど現在のリクエスト由来の値が、安全でない形で HTML に反映されるケースです。",
      },
      {
        title: "Stored XSS",
        body: "コメント、プロフィール、文書本文など保存された入力が、後から他ユーザーに active content として表示されるケースです。",
      },
      {
        title: "DOM-based XSS",
        body: "クライアントコードが location、hash、postMessage などの信頼できない値を unsafe sink に渡すケースです。",
      },
      {
        title: "Filter / CSP bypass",
        body: "イベントハンドラ、SVG/MathML、javascript: URL、エンコーディング、テンプレート構文で弱いフィルタや不完全な CSP を迂回できないか確認します。",
      },
      {
        title: "Account abuse",
        body: "スクリプトが実行されると、ユーザー権限でリクエストを送信し、画面を操作し、ユーザーがアクセスできるデータを悪用できます。",
      },
      {
        title: "Phishing / exfiltration",
        body: "iframe、オーバーレイ、通知、クリップボード、postMessage により、秘密情報の入力誘導や観測可能な情報の外部送信が起こります。",
      },
    ],
    sanitizationHeading: "Sanitize 実務ガイド",
    sanitizationIntro:
      "ユーザー機能として HTML を許可する必要がある場合、単純な文字列置換や blacklist ではなく、コンテキスト別 encoding と検証済み sanitizer policy を組み合わせて設計します。",
    sanitizationCards: [
      {
        title: "DOMPurify",
        body: "DOMPurify は HTML、SVG、MathML から実行可能な危険要素を除去する代表的な sanitizer です。dangerouslySetInnerHTML、Markdown/MDX 出力、rich text rendering のように HTML を意図的に描画する箇所で使います。",
      },
      {
        title: "Node.js / SSR",
        body: "サーバー側 sanitize には DOM 実装が必要です。Node.js では最新の jsdom と DOMPurify を組み合わせ、client/server の allowlist がずれないようテストします。",
      },
      {
        title: "Policy documentation",
        body: "許可する tag、attribute、URL protocol/host、iframe sandbox、CSP を機能単位で記録します。sanitize 後に別 renderer が HTML を変形すると防御効果が失われる可能性があります。",
      },
    ],
    sanitizationLinksHeading: "DOMPurify / sanitize 資料",
    sanitizationLinks: [
      {
        label: "DOMPurify GitHub",
        href: "https://github.com/cure53/DOMPurify",
      },
      {
        label: "DOMPurify npm",
        href: "https://www.npmjs.com/package/dompurify",
      },
      {
        label: "DOMPurify on Node.js",
        href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
      },
      {
        label: "OWASP HTML Sanitization",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
      },
    ],
    referencesHeading: "参考資料",
    references: [
      {
        label: "Hacker101 CTF write-ups",
        href: "https://github.com/8r0wn13/hacker101_ctf",
      },
      {
        label: "PortSwigger XSS overview",
        href: "https://portswigger.net/web-security/cross-site-scripting",
      },
      {
        label: "PortSwigger XSS cheat sheet",
        href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
      },
      {
        label: "PayloadsAllTheThings XSS",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
    ],
    scenariosHeading: "シナリオ",
    scenariosIntro:
      "カテゴリ別の攻撃シナリオ。カードから HTML payload または embed コードをコピーし、詳細ページでさらにテストできます。",
    howToUseHeading: "使い方",
    howToUseSteps: [
      "目的のシナリオページを開く。",
      "ホームカードまたは詳細ページから HTML payload または iframe コードをコピー。",
      "自サービス(エディタ、ノート、wiki など)に貼り付けて保存。",
      "レンダリング、sandbox、CSP、postMessage 検証、実際のブラウザ挙動を確認。",
    ],
    warningTitle: "注意",
    warningBody:
      "自身が権限を持つサービスに対してのみテストしてください。第三者サービスに対する試行は不正アクセス禁止法等に抵触する可能性があります。",
    contributingHeading: "コントリビュート (Issues / PR)",
    contributingBody: [
      "本プロジェクトは source-available ライセンスで運用しています。ソースは公開していますが、フォークして別のデプロイを運用したり、再配布・商用利用することは許可していません。",
      "アイデア、バグ報告、翻訳改善、新シナリオ提案は歓迎します。まず Issue を立てて方針を合意し、採用された変更は collaborator として直接ブランチを push する PR フローを推奨します。",
      "ライセンスとコントリビューションポリシーの全文は LICENSE と CONTRIBUTING.md を参照してください。",
    ],
    contributingLinks: [
      {
        label: "Issue を立てる",
        href: "https://github.com/Kimsangmook/xss-playground/issues/new/choose",
      },
      {
        label: "Pull Request 一覧",
        href: "https://github.com/Kimsangmook/xss-playground/pulls",
      },
      {
        label: "CONTRIBUTING.md",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/CONTRIBUTING.md",
      },
      {
        label: "LICENSE",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/LICENSE",
      },
    ],
  },
  scenarioPage: {
    sandboxMatrix: "sandbox ポリシー別の挙動",
    policy: "ポリシー",
    expectedResult: "想定結果",
    noSandbox: "sandbox 未指定",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (最も厳格)',
    sopBlocks:
      "このシナリオは sandbox とは別に Same-Origin Policy が直接ブロックします。",
    works: "動作",
    blocked: "ブロック",
    partial: "部分動作",
    actions: "実行",
    explanation: "解説",
    embedSnippet: "Embed スニペット",
    embedSnippetDescription:
      "このスニペットは埋め込み専用ページを使用します。自サービスに貼り付けてレンダリング/ブロックの挙動を確認してください。",
    embeddedBadge: "EMBEDDED",
    htmlSurfaceTitle: "HTML payload テスト",
    domSurfaceTitle: "DOM sink テスト",
    surfaceDescription:
      "このシナリオは iframe sandbox ではなく、ユーザー入力が HTML/DOM にどう描画されるかを検証します。",
    sandboxPresetLabels: [
      "sandbox なし (基本動作)",
      'sandbox="" (最も厳格)',
      'sandbox="allow-scripts"',
      'sandbox="allow-scripts allow-same-origin"',
      'sandbox="allow-scripts allow-top-navigation"',
      'sandbox="allow-scripts allow-forms allow-popups"',
    ],
    copySnippet: "コピー",
    copied: "コピー済み",
    copyFailed: "コピーできませんでした",
    unrestrictedSandboxWarning:
      "現在のスニペットには sandbox 制限がありません。挙動確認用であり、実サービスのデフォルト設定には使用しないでください。",
  },
  // 시나리오/카테고리는 영어 dictionary 를 fallback 으로 사용
  scenarios: {},
  categories: {
    html: "HTML Injection",
    dom: "DOM XSS",
    protocol: "URL / Protocol",
    context: "Context Breakout",
    file: "File Upload",
    content: "User Content",
    navigation: "Navigation",
    communication: "Communication",
    exfil: "Exfiltration",
    phishing: "Phishing",
    delayed: "Delayed / Chained",
    annoyance: "Annoyance",
    probe: "Probe",
  },
};
