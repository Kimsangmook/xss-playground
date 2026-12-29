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
    skills: "スキル",
    forum: "フォーラム",
    github: "GitHub",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    skipToContent: "本文へスキップ",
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
    scenariosHeading: "シナリオ",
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
