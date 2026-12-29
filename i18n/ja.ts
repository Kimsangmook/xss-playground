import type { IDictionary } from "./types";

export const ja: IDictionary = {
  site: {
    name: "XSS Playground",
    tagline: "XSS のデータフローと対策シナリオ",
    description:
      "シミュレーションを通じて、蓄積型・反射型・DOM ベースの XSS のデータフローと描画時の対策を学ぶ公開プレイグラウンドです。",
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
    primary: "メインナビゲーション",
    languages: "言語",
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
    copyReadyLabel: "スニペット",
    openDetails: "詳細とバリエーションを見る",
    aboutHeading: "About",
    aboutBody: [
      "フロントエンド開発者の Sangmook Kim です。開発者が XSS のデータフローと描画時の対策を学ぶために、このプレイグラウンドを作りました。",
      "フローシミュレーターでは、入力から保存、描画までをたどり、テキストプレビューと予測結果を比較できます。",
    ],
    contact: "問い合わせ",
    intentHeading: "プロジェクトの意図",
    intentBody: [
      "埋め込みシナリオで操作を選ぶと、予想される動作がシミュレーションログに表示されます。一部のシナリオでは、内部の遷移先をプレビューできます。",
      "コピーした iframe の既定のサンドボックスでは、シミュレーション画面を動かすためにスクリプトの実行を許可しています。",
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
      "カテゴリを開くと、シナリオの説明とスニペットを確認できます。詳細ページでは関連するブラウザーの動作と対策を説明しています。",
    howToUseHeading: "使い方",
    howToUseSteps: [
      "フローシミュレーターで例を選び、入力と予測される描画結果を比較します。",
      "シナリオを開いて対策を確認します。埋め込みシミュレーションがある場合は、操作を選んでシミュレーションログを確認します。",
      "隔離された開発環境にデモを埋め込むときは、iframe の既定のサンドボックス設定を使用します。",
    ],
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
