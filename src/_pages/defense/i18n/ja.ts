import type { IDefenseI18n } from "./types";

export const ja: IDefenseI18n = {
  seoTitle: "XSS 対策 - 修正前後のコードとサニタイズ運用の注意点",
  seoDescription:
    "出力先ごとの XSS 対策を修正前後のコードでまとめました。DOMPurify などのサニタイザーを入れたあとに書式が崩れるケースやまだ実行されるケース、修正後に同じテストコードで再確認する方法を扱います。",
  title: "XSS 対策",
  summary:
    "対策は、値をどこに出力するかで決まります。出力先ごとの修正前後のコードと、サニタイザーを入れたあとに起きる問題をまとめました。修正したら、リンク先のテストコードで再確認してください。",
  tocLabel: "このページの内容",
  labels: {
    before: "修正前",
    after: "修正後",
    recheck: "このテストコードで再確認",
  },
  principles: {
    title: "3 つの原則",
    intro: "次の 3 つから、出力先に合うものを選びます。",
    headers: { method: "方法", does: "やること", where: "使う場所" },
    rows: [
      {
        method: "エスケープ（エンコード）",
        does: "値を文字のまま表示します。<code>&lt;</code> はタグではなく文字として出力されます。",
        where:
          "コメント、ニックネーム、検索語など、テキストとして表示する値。ほとんどの値はここに当たります。",
      },
      {
        method: "サニタイズ",
        does: "HTML は残し、実行されうる部分だけを取り除きます。",
        where: "リッチテキストや Markdown の出力など、HTML として表示する値。",
      },
      {
        method: "検証",
        does: "許可した形式でなければ受け付けません。",
        where:
          "URL のプロトコルとホスト、色、サイズなど、形式が決まっている値。",
      },
    ],
    notes: [
      "処理するのは保存時ではなく出力時です。同じ値が HTML、属性、URL、script ブロックにそれぞれ出力されることがあり、出力先ごとに必要な処理が違います。出力時に処理すれば、過去に保存された値やあとから実行される値もまとめて防げます。",
      "テキストで足りる値にサニタイザーを使わないでください。エスケープのほうが単純で安全です。",
    ],
  },
  byOutput: {
    title: "出力先ごとの修正前後",
    intro:
      "例はフレームワークを使わない JavaScript です。このページでは実行されず、文字として表示されるだけです。",
    items: {
      "html-text": {
        title: "HTML テキスト",
        body: "文字列を連結して HTML を作ると、値の中のタグがそのまま解釈されます。要素を作って <code>textContent</code> で入れてください。",
      },
      attribute: {
        title: "HTML 属性",
        body: "属性値は引用符を閉じて抜け出し、<code>onerror</code> のようなイベントハンドラーを付け足せます。文字列を組み立てずに <code>setAttribute</code> を使ってください。ニックネームや画像の説明のような、ささいに見える値がここに当たります。",
      },
      url: {
        title: "URL",
        body: "<code>href</code> や <code>src</code> に入る値はエスケープだけでは防げません。<code>javascript:</code> のようなプロトコルは文字どおりでも実行されるからです。ブラウザの URL パーサーで解析し、許可したプロトコルだけを通してください。デコードを自前で実装すると、エンコードされたバイパスを見逃します。",
      },
      "script-block": {
        title: "script ブロック",
        body: "<code>JSON.stringify</code> は引用符を処理しますが、<code>&lt;/script&gt;</code> はそのまま残します。値の中の <code>&lt;/script&gt;</code> がブロックを閉じると、その後ろは HTML として解釈されます。<code>&lt;</code> を <code>\\u003c</code> に置き換えてください。JSON-LD も同じです。",
      },
      dom: {
        title: "DOM 操作",
        body: "<code>location</code>、<code>postMessage</code>、ストレージから読んだ値はサーバーを通らないため、サーバー側の対策が効きません。<code>innerHTML</code>、<code>insertAdjacentHTML</code>、<code>document.write</code> に渡さないでください。",
      },
      css: {
        title: "CSS",
        body: "style の文字列に値を入れると、別のプロパティや <code>url()</code> を注入できます。形式を検証した値だけを、プロパティ 1 つに設定してください。",
      },
    },
  },
  framework: {
    title: "React と Next.js では",
    intro:
      "React は <code>{value}</code> で入れた値を自動でエスケープします。残るリスクは、自動エスケープが効かない次の 4 か所です。",
    headers: { place: "場所", why: "なぜ危険か", fix: "対策" },
    rows: [
      {
        place: "<code>dangerouslySetInnerHTML</code>",
        why: "文字列がそのまま HTML になります。",
        fix: "サニタイズした値だけを渡します。",
      },
      {
        place: "<code>href</code>、<code>src</code>",
        why: "React 18 まではプロトコルを検証しません。React 19 は <code>javascript:</code> URL をブロックしますが、ほかのプロトコルやホストは見ません。",
        fix: "上の URL 検証を通します。",
      },
      {
        place: "script に入れる JSON",
        why: "JSON-LD や初期データを <code>dangerouslySetInnerHTML</code> で入れています。",
        fix: "<code>&lt;</code> を <code>\\u003c</code> に置き換えます。",
      },
      {
        place: "ref による DOM 操作",
        why: "<code>ref.current.innerHTML</code> は React を通りません。",
        fix: "<code>textContent</code> を使うか、state でレンダリングします。",
      },
    ],
    notes: [
      "サニタイズは 1 つのコンポーネントにまとめてください。<code>dangerouslySetInnerHTML</code> を使う場所がそのコンポーネントだけなら、レビューも検索も楽になります。",
      "Next.js の Route Handler や API Route で HTML を文字列として組み立てて返すと、React の自動エスケープは効きません。コールバックページとエラーページを確認してください。",
      "Vue の <code>v-html</code> や、サーバーテンプレートのエスケープなし出力（EJS の <code>&lt;%- %&gt;</code>、Jinja の <code>|safe</code>）も、<code>dangerouslySetInnerHTML</code> と同じ扱いです。",
    ],
  },
  sanitize: {
    title: "サニタイズ運用の注意点",
    intro:
      "サニタイザーを入れて終わりではありません。入れたあとに正常な書式が崩れるケースと、入れたのに実行される経路が残るケースをまとめました。例は DOMPurify を前提にしています。",
    log: {
      title: "適用する前に、何が消えるかを先に確認する",
      body: "運用中のサービスにサニタイザーを入れると、危険なコードだけが消えるわけではありません。エディタが使うカスタム属性や、ユーザーが意図して入れた正常な書式も一緒に消え、既存の投稿が崩れます。デフォルトの許可リストは、あなたのサービスのエディタを知らないからです。",
      defaults:
        "DOMPurify 3.5 のデフォルト設定は、<code>data-</code> で始まらないカスタム属性、カスタム要素、リンクの <code>target</code>、<code>iframe</code> を削除します。<code>style</code>、<code>class</code>、<code>form</code> は残します。",
      steps: [
        "保存済みの投稿にサニタイズをかけ、結果は画面に使わずに、削除されたタグと属性の名前だけをログに集めます。",
        "集まった名前を頻度順に見て、正常な書式と危険な要素に分けます。",
        "正常な書式だけを許可リストに追加し、追加した理由も一緒に残します。",
        "適用後もログを残し、新しく消えているものがないかを見ます。",
      ],
      codeLabel: "削除されたタグと属性の名前を集める",
      notes: [
        "すでに実行される脆弱性が確認されているなら、ログを集めながら待たないでください。先に適用して防ぎ、崩れた書式はログを見て許可リストに戻します。",
        "ログにはタグと属性の名前だけを残してください。値にはユーザーの投稿や攻撃文字列が入っています。",
        "<code>on</code> で始まる属性、<code>script</code>、<code>srcdoc</code> は、頻度が高くても許可リストに入れません。",
      ],
    },
    bypass: {
      title: "入れたのに実行されるケース",
      items: {
        reassemble: {
          title: "サニタイズした値をもう一度 HTML に組み立てる",
          body: "画面に入れたあとで属性値を取り出し、文字列として連結すると、その時点で新しい HTML になります。サニタイズは画面に入れる直前の最後の処理にしてください。",
        },
        screens: {
          title: "1 つの画面だけサニタイズしている",
          body: "同じ投稿が、閲覧画面、編集画面、プレビュー、管理画面のそれぞれに出力されます。出力している場所をすべて洗い出し、画面ごとに確認してください。",
        },
        tagName: {
          title: "エディタが入力値からタグ名や属性を作る",
          body: "見出しレベルのような値でタグ名を組み立てると、サニタイザーを通らない経路ができます。タグ名は決めておいたリストからだけ選ぶようにしてください。",
        },
        finalHtml: {
          title: "保存形式と最終的な HTML が違う",
          body: "エディタの JSON や Markdown を保存前にフィルタしても、レンダラーが作る HTML は別物です。最終的な HTML を基準にサニタイズしてください。",
        },
        notHtml: {
          title: "script ブロックとサーバーが直接作るレスポンスは対象外",
          body: "HTML サニタイザーは、script 内の JSON や文字列で組み立てたコールバックページを守りません。上の script ブロックの処理を別に適用してください。",
        },
        iframe: {
          title: "iframe を許可したのに URL を制限していない",
          body: "埋め込みのために iframe タグを許可したなら、<code>src</code> のホストを許可リストで検証し、<code>sandbox</code> を付けてください。<code>srcdoc</code> は許可しません。",
        },
        nonScript: {
          title: "スクリプト以外は残る",
          body: "<code>style</code>、<code>class</code>、<code>form</code> はデフォルト設定で残り、画面を覆う表示や偽の入力フォームに使えます。ユーザーコンテンツに不要なら禁止リストに入れてください。",
        },
      },
    },
    ops: {
      title: "運用していると起きる問題",
      items: [
        {
          title: "サーバーとブラウザで結果が違う",
          body: "サーバーレンダリングでは jsdom の上で動くため、設定やバージョンが違うと結果が変わります。設定を 1 つのファイルで共有し、同じ入力で両方をテストしてください。",
        },
        {
          title: "許可リストが広がり続ける",
          body: "機能の要望のたびにタグや属性を足していくと、なぜ許可したのか誰もわからなくなります。項目ごとに理由を書き、期待する出力をテストで固定してください。",
        },
        {
          title: "バージョンが古いとバイパスが残る",
          body: "ブラウザのパーサーの違いを突くバイパスは、サニタイザーのバージョンアップで塞がれます。サニタイザーの更新はセキュリティ作業として扱ってください。",
        },
        {
          title: "リンクの target が消える",
          body: '新しいタブで開くリンクが必要なら <code>target</code> を許可し、フックで <code>rel="noopener noreferrer"</code> を一緒に付けてください。',
        },
      ],
      linkCodeLabel: "target を許可して rel を付ける",
    },
  },
  isolation: {
    title: "埋め込みとユーザーファイルの隔離",
    intro:
      "外部ページを iframe で埋め込むときや、ユーザーがアップロードしたファイルを表示するときは、エンコードでは防げません。実行されても自分のサービスに届かないように隔離します。",
    items: [
      {
        title: "ホストの許可リスト",
        body: "iframe で開けるホストを決めておいてください。任意の URL を許可すると、フィッシング画面、強制的な遷移、外部への送信がすべて可能になります。",
      },
      {
        title: "sandbox は最も厳しい値から始める",
        body: "<code>sandbox</code> には必要な権限だけを 1 つずつ追加してください。<code>allow-top-navigation</code>、<code>allow-popups</code>、<code>allow-forms</code>、<code>allow-downloads</code> は、信頼できるホスト以外には与えません。同一オリジンのコンテンツに <code>allow-scripts</code> と <code>allow-same-origin</code> を両方与えると、sandbox が無効になります。",
      },
      {
        title: "権限の委譲は最小限に",
        body: "<code>allow</code> 属性で、全画面表示、自動再生、クリップボードなどの権限を渡さないでください。埋め込みのサイズは親ページが固定し、外部コンテンツであることを表示します。",
      },
      {
        title: "ユーザーファイルは別オリジンから",
        body: "アップロードされたファイルは、Cookie のない別ドメインから配信してください。レスポンスに <code>Content-Security-Policy: sandbox</code> を付け、Content-Type はサーバーが検証した値を指定します。",
      },
    ],
    message: {
      title: "postMessage を受け取る側",
      items: [
        "<code>event.origin</code> が許可したオリジンと完全に一致するかを比較してください。<code>endsWith</code> のような部分一致はバイパスされます。",
        "あらかじめ決めた type と構造のメッセージだけを処理し、内容を HTML として出力したり、メッセージ内の URL に遷移したりしないでください。",
        '送る側では、<code>targetOrigin</code> に <code>"*"</code> ではなく受信側のオリジンを指定してください。トークンはメッセージで渡さないのが最も安全です。',
      ],
    },
  },
  myths: {
    title: "よくある誤解",
    headers: { myth: "誤解", fact: "実際" },
    rows: [
      {
        myth: "React や Vue を使えば安全",
        fact: "自動エスケープが効くのはテキストバインディングだけです。<code>dangerouslySetInnerHTML</code>、<code>v-html</code>、URL 属性、直接の DOM 操作はそのまま残ります。",
      },
      {
        myth: "入力時にフィルタすればよい",
        fact: "同じ値が HTML、属性、URL、script にそれぞれ出力され、出力先ごとに危険な文字が違います。あとから追加された画面や過去のデータも防げません。",
      },
      {
        myth: "script タグだけ消せばよい",
        fact: "イベントハンドラー属性、<code>javascript:</code> URL、SVG でも実行されます。ブラックリストではなく許可リストで管理する必要があります。",
      },
      {
        myth: "サニタイザーを入れたので完了",
        fact: "上の注意点のとおり、サニタイザーを通らない経路が残ります。",
      },
      {
        myth: "CSP があれば大丈夫",
        fact: "CSP は見逃した経路の被害を減らす補助的な手段です。<code>'unsafe-inline'</code> が入っていると、インラインスクリプトを防げません。",
      },
    ],
  },
  extra: {
    title: "補助的な対策",
    intro:
      "出力時の処理で見逃した経路があっても、被害を減らす設定です。出力時の処理の代わりにはなりません。",
    items: [
      {
        title: "CSP",
        body: "nonce ベースの <code>script-src</code> を使うと、注入されたインラインスクリプトやイベントハンドラーは実行されません。<code>img-src</code> で画像のホストを制限すれば、img タグで任意の URL にリクエストを送ることも防げます。",
      },
      {
        title: "Trusted Types の導入",
        body: "CSP に <code>require-trusted-types-for 'script'</code> を入れると、文字列を <code>innerHTML</code> のようなシンクにそのまま渡したときに例外が発生し、見逃した経路を開発中に見つけられます。適用する前にブラウザの対応状況を確認してください。",
      },
      {
        title: "Cookie",
        body: "セッション Cookie に <code>HttpOnly</code> を付けると、スクリプトから読めません。<code>SameSite=Lax</code> 以上なら、ほかのサイトからの POST や画像リクエストに Cookie は付きません。状態を変えるリクエストは GET で受け付けないでください。",
      },
    ],
    codeLabel: "レスポンスヘッダーの例",
  },
  verify: {
    title: "修正後の確認",
    intro: "修正できたと判断する前に、同じテストコードで再確認してください。",
    steps: [
      "各項目にリンクされたシナリオで、テストコードをコピーします。",
      "権限のある開発環境で、修正前に実行された場所にもう一度入れます。",
      "確認ページに遷移しなければ、その経路は塞がれています。同じ値が出力されるほかの画面でも繰り返します。",
    ],
    checkLink: "自分のサービスにある機能を選んでチェックする",
    skillLink: "AI コーディングツールでコード全体をチェックする",
    learnLink: "攻撃面と脅威は学習ノートで読む",
  },
};
