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
    examples: "シナリオ",
    learn: "学習ノート",
    forum: "フォーラム",
    github: "GitHub",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
  },
  home: {
    aboutHeading: "作者について",
    aboutBody: [
      "フロントエンド開発者の Sangmook Kim です。開発者が XSS のデータフローと描画時の対策を学ぶために、このプレイグラウンドを作りました。",
      "シミュレーターでは、攻撃コードを隔離された iframe で実際に実行し、出力位置と防御を変えながら結果を比較できます。",
    ],
    contact: "問い合わせ",
    intentHeading: "プロジェクトの意図",
    intentBody: [
      "埋め込みシナリオで操作を選ぶと、予想される動作がシミュレーションログに表示されます。一部のシナリオでは、内部の遷移先をプレビューできます。",
      "コピーした iframe の既定のサンドボックスでは、シミュレーション画面を動かすためにスクリプトの実行を許可しています。",
    ],
    threatsHeading: "XSS の主な脅威",
    threatsIntro:
      "Hacker101 CTF と PortSwigger Web Security Academy の XSS 資料を参考に、このプロジェクトで確認するリスクを整理しました。",
    threats: [
      {
        title: "反射型 XSS",
        body: "クエリ、検索語、エラーメッセージなど現在のリクエスト由来の値が、安全でない形で HTML に反映されるケースです。",
      },
      {
        title: "蓄積型 XSS",
        body: "コメント、プロフィール、文書本文などの保存された入力が、後からほかのユーザーに実行可能なコンテンツとして表示されるケースです。",
      },
      {
        title: "DOM ベースの XSS",
        body: "クライアントのコードが location、hash、postMessage などの信頼できない値を、innerHTML や eval のような危険な場所に渡すケースです。",
      },
      {
        title: "フィルター / CSP のすり抜け",
        body: "イベントハンドラー、SVG/MathML、javascript: URL、エンコーディング、テンプレート構文が、弱い拒否リストや不完全な CSP をすり抜けないか確認します。",
      },
      {
        title: "アカウント権限の悪用",
        body: "スクリプトが実行されると、ユーザー権限でリクエストを送信し、画面を操作し、ユーザーがアクセスできるデータを悪用できます。",
      },
      {
        title: "フィッシング / 情報の外部送信",
        body: "iframe、オーバーレイ、通知、クリップボード、postMessage により、秘密情報の入力誘導や観測可能な情報の外部送信が起こります。",
      },
    ],
    sanitizationHeading: "HTML サニタイズの実務ガイド",
    sanitizationIntro:
      "ユーザーに HTML を許可する必要がある場合、文字列の置換や拒否リストに頼らないでください。出力位置に合ったエンコードと、検証済みのサニタイザーを組み合わせます。",
    sanitizationCards: [
      {
        title: "DOMPurify",
        body: "HTML、SVG、MathML から実行される恐れのある要素を取り除く、代表的なサニタイザーです。dangerouslySetInnerHTML、Markdown/MDX の出力、リッチテキストなど、意図して HTML を入れる場所だけで使います。",
      },
      {
        title: "Node.js / SSR",
        body: "サーバー側で使うには DOM の実装が必要です。Node.js では最新の jsdom と組み合わせ、クライアントとサーバーの許可リストがずれないよう、設定を共有してテストします。",
      },
      {
        title: "ポリシーの文書化",
        body: "許可するタグ、属性、URL のプロトコルとホスト、iframe の sandbox、CSP を機能ごとに記録します。サニタイズ後に別のレンダラーが HTML を変えると、防御が崩れることがあります。",
      },
    ],
    sanitizationLinksHeading: "DOMPurify とサニタイズの資料",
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
    howToUseHeading: "使い方",
    howToUseSteps: [
      "シミュレーターでサンプルを実行し、エスケープや CSP を有効にしたときに結果がどう変わるかを比較します。",
      "シナリオを開いて対策を確認します。埋め込みシミュレーションがある場合は、操作を選んでシミュレーションログを確認します。",
      "隔離された開発環境にデモを埋め込むときは、iframe の既定のサンドボックス設定を使用します。",
    ],
    contributingHeading: "貢献する",
    contributingBody: [
      "このプロジェクトはソースを公開していますが（source-available）、フォークしたコードを別途デプロイすること、再配布、商用利用は許可していません。",
      "アイデア、バグ報告、翻訳の改善、新しいシナリオの提案を歓迎します。まず Issue で相談してください。承認された変更は、共同作業者として追加された後、このリポジトリにブランチを作成して PR を送れます。",
      "ライセンスと貢献ポリシーの全文は、LICENSE と CONTRIBUTING.md を参照してください。",
    ],
    contributingLinks: [
      {
        label: "Issue を登録",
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
    sandboxMatrix: "sandbox ポリシー別の動作",
    policy: "ポリシー",
    expectedResult: "想定結果",
    noSandbox: "sandbox なし",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (最も厳格)',
    sopBlocks:
      "このシナリオは sandbox に関係なく、Same-Origin Policy が直接ブロックします。",
    works: "動作した",
    blocked: "ブロックされた",
    partial: "一部動作",
    actions: "実行",
    explanation: "解説",
    embedSnippet: "埋め込みコード",
    embeddedBadge: "埋め込み",
    htmlSurfaceTitle: "HTML 出力で確認すること",
    domSurfaceTitle: "DOM 操作で確認すること",
    surfaceDescription:
      "iframe ではなく、ユーザー入力が HTML や DOM に出力される場所を検証します。",
    copySnippet: "埋め込みコードをコピー",
  },
  categories: {
    html: "HTML への挿入",
    dom: "DOM XSS",
    protocol: "URL / プロトコル",
    context: "コンテキストからの脱出",
    file: "ファイルアップロード",
    content: "ユーザーコンテンツ",
    navigation: "ページ移動",
    communication: "通信",
    exfil: "情報の窃取",
    phishing: "フィッシング",
    delayed: "遅延 / 連鎖",
    annoyance: "妨害",
    probe: "調査",
  },
};
