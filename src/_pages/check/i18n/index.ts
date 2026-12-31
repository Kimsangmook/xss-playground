import type { TTestMode } from "@/entities/scenario";
import type { Locale } from "@/shared/config";
import type { TCheckId, TCheckResult } from "../model/checks";

interface IFeature {
  name: string;
  /** 고를 때 보이는 한 줄 */
  hint: string;
  /** 코드를 넣는 방법과 열어 볼 화면 */
  how: string;
}

export interface ICheckI18n {
  seoTitle: string;
  seoDescription: string;
  title: string;
  summary: string;
  scopeTitle: string;
  scopeBody: string;
  pickTitle: string;
  pickLead: string;
  features: Record<TCheckId, IFeature>;
  runTitle: string;
  runLead: string;
  empty: string;
  code: string;
  copy: string;
  download: string;
  /** 코드가 실행되면 보이는 것 */
  signs: Record<TTestMode, string>;
  resultLabel: string;
  results: Record<TCheckResult, string>;
  ranNote: string;
  defense: string;
  summaryTitle: string;
  waiting: { title: string; body: string };
  ran: { title: string; body: string };
  clear: { title: string; body: string };
  privacy: string;
  aiTitle: string;
  aiLead: string;
  promptLabel: string;
  promptCopy: string;
  skillLink: string;
  scenariosLink: string;
  prompt: {
    lead: string;
    ran: string;
    notRun: string;
    untested: string;
    fix: string;
    search: string;
  };
}

export const I18N: Record<Locale, ICheckI18n> = {
  ko: {
    seoTitle: "내 서비스 XSS 점검 - 막고 있는지 직접 확인하기",
    seoDescription:
      "댓글, 검색, 프로필 링크, 파일 업로드처럼 내 서비스에 있는 기능을 고르면 입력해 볼 XSS 테스트 코드와 결과 확인 방법, 방어 방법을 알려 줍니다. 무료이고 가입이 필요 없습니다.",
    title: "내 서비스가 XSS를 막고 있는지 확인하기",
    summary:
      "서비스에 있는 기능을 고르고, 제공된 테스트 코드를 개발 환경에 입력해 봅니다. 실행 여부를 표시하면 방어 방법과 AI 도구에 붙여 넣을 프롬프트까지 정리해 드립니다.",
    scopeTitle: "권한이 있는 개발 환경에서만",
    scopeBody:
      "직접 관리하거나 허가받은 환경에서 테스트 계정으로 확인하세요. 운영 환경이나 타인의 서비스에는 사용하지 마세요. 테스트가 끝나면 저장한 테스트 데이터를 삭제하세요.",
    pickTitle: "1. 내 서비스에 있는 기능 고르기",
    pickLead: "자주 쓰이는 기능 세 가지는 미리 선택해 두었습니다.",
    features: {
      post: {
        name: "댓글, 게시글",
        hint: "작성한 글이 다른 사용자에게 노출되는 곳",
        how: "글을 등록한 뒤 그 글이 표시되는 페이지를 엽니다. 목록, 상세, 수정 페이지가 따로 있으면 모두 확인하세요.",
      },
      search: {
        name: "검색어, URL 파라미터",
        hint: "검색어나 URL 파라미터를 화면에 출력하는 곳",
        how: "검색창에 입력하고 검색합니다. URL 파라미터를 화면에 출력하는 곳이면 코드를 URL 인코딩해 파라미터 값으로 넣고 여세요.",
      },
      link: {
        name: "링크 입력란",
        hint: "프로필의 홈페이지 URL, 버튼 링크",
        how: "URL 입력란에 넣고 저장한 뒤, 화면에 생성된 링크를 클릭합니다.",
      },
      refill: {
        name: "닉네임, 값이 다시 채워지는 입력란",
        hint: "저장한 값이 입력란에 다시 표시되는 곳",
        how: "값을 저장하고 수정 페이지를 다시 엽니다. 자동으로 포커스되지 않으면 해당 입력란을 클릭하세요.",
      },
      markdown: {
        name: "Markdown 에디터",
        hint: "Markdown을 HTML로 변환해 보여 주는 곳",
        how: "본문에 입력하고 미리보기와 저장된 페이지를 각각 연 뒤, 생성된 링크를 클릭합니다.",
      },
      upload: {
        name: "파일 업로드",
        hint: "이미지나 첨부 파일을 업로드하는 곳",
        how: "SVG 파일을 다운로드해 업로드한 뒤, 업로드된 파일의 원본 URL을 새 탭에서 엽니다.",
      },
      initialData: {
        name: "script 안의 초기 데이터",
        hint: "서버가 script 태그 안에 값을 삽입하는 곳",
        how: "그 값의 출처가 되는 입력란에 넣고 페이지를 새로 고칩니다.",
      },
      admin: {
        name: "관리자 페이지, 로그",
        hint: "문의나 신고 내용을 내부에서 나중에 조회하는 곳",
        how: "문의나 신고로 제출한 뒤, 그 내용을 보여 주는 관리자 페이지를 엽니다.",
      },
    },
    runTitle: "2. 코드를 입력하고 결과 표시하기",
    runLead:
      "테스트 코드는 XSS Playground의 확인 페이지로 이동시킬 뿐, 쿠키나 스토리지, 입력값을 읽지 않습니다.",
    empty: "위에서 점검할 기능을 하나 이상 선택해 주세요.",
    code: "테스트 코드",
    copy: "코드 복사",
    download: "SVG 파일 다운로드",
    signs: {
      observe:
        "페이지 맨 위에 “XSS Playground”로 시작하는 링크가 나타나면 실행된 것입니다.",
      move: "페이지가 XSS Playground 확인 페이지로 이동하면 실행된 것입니다.",
      click:
        "클릭했을 때 XSS Playground 확인 페이지로 이동하면 실행된 것입니다.",
    },
    resultLabel: "결과",
    results: { ran: "실행됨", notRun: "실행 안 됨" },
    ranNote:
      "입력값이 코드로 실행됐습니다. 다른 사용자가 입력한 코드도 이 위치에서 실행될 수 있습니다.",
    defense: "방어 방법 보기",
    summaryTitle: "3. 결과",
    waiting: {
      title: "{total}곳 중 {count}곳을 확인했습니다",
      body: "남은 곳도 코드를 입력하고 결과를 표시하세요.",
    },
    ran: {
      title: "{total}곳 중 {count}곳에서 실행됐습니다",
      body: "이 위치는 아직 방어되지 않았습니다. 방어 방법에 따라 수정한 뒤 같은 코드로 다시 확인하세요.",
    },
    clear: {
      title: "확인한 {total}곳에서는 실행되지 않았습니다",
      body: "직접 테스트한 위치에 한정된 결과이며, 서비스 전체가 안전하다는 뜻은 아닙니다. 나머지는 아래 프롬프트로 코드를 점검해 보세요.",
    },
    privacy:
      "표시한 결과는 이 페이지에만 남습니다. 저장하거나 전송하지 않으며, 새로 고침하면 사라집니다.",
    aiTitle: "4. AI 도구로 코드까지 점검하기",
    aiLead:
      "표시한 결과를 바탕으로 만든 프롬프트입니다. XSS 점검 스킬을 설치한 Claude Code나 Codex에 붙여 넣으면 원인 코드와 직접 테스트하지 못한 위치까지 점검합니다.",
    promptLabel: "프롬프트",
    promptCopy: "프롬프트 복사",
    skillLink: "XSS 점검 스킬 설치하기",
    scenariosLink: "다른 시나리오도 보기",
    prompt: {
      lead: "이 프로젝트의 XSS를 점검해 줘. XSS Playground 테스트 코드로 직접 확인한 결과는 아래와 같아.",
      ran: "실행된 곳:",
      notRun: "실행되지 않은 곳:",
      untested: "아직 확인하지 않은 곳:",
      fix: "실행된 곳부터 입력이 출력되는 코드를 찾아 원인과 최소한의 수정 방법을 알려 줘. 같은 방식으로 출력하는 다른 곳도 찾아 줘.",
      search: "내가 적지 않은 곳까지 포함해 입력이 출력되는 코드를 찾아 줘.",
    },
  },
  en: {
    seoTitle: "XSS Check for Your Site - See What Gets Through",
    seoDescription:
      "Pick the features your site has, such as comments, search, profile links, or file uploads. Get the XSS test code to try, how to read the result, and how to fix it. Free, no sign-up.",
    title: "Check whether your site blocks XSS",
    summary:
      "Pick the features your site has and try each test code in your dev environment. Mark whether it ran, and you get the fix plus a prompt to paste into your AI tool.",
    scopeTitle: "Only in a dev environment you’re authorized to test",
    scopeBody:
      "Use a test account in an environment you own or have permission to test. Never test production or someone else’s site. Delete your test data when you’re done.",
    pickTitle: "1. Pick the features your site has",
    pickLead: "Three common features are preselected.",
    features: {
      post: {
        name: "Comments and posts",
        hint: "Content other users see",
        how: "Submit the code as a post, then open the page that renders it. If the list, detail, and edit views are separate, open each one.",
      },
      search: {
        name: "Search terms and URL parameters",
        hint: "Pages that echo a search term or URL parameter",
        how: "Enter the code in the search box and search. If the page echoes a URL parameter, URL-encode the code, set it as the parameter value, and open the URL.",
      },
      link: {
        name: "Link fields",
        hint: "Profile website, button link",
        how: "Save the code in the URL field, then click the link the page renders.",
      },
      refill: {
        name: "Nicknames and prefilled fields",
        hint: "Saved values prefilled into an input",
        how: "Save the value and reopen the edit page. If the field doesn’t get focus automatically, click it.",
      },
      markdown: {
        name: "Markdown editor",
        hint: "Markdown rendered as HTML",
        how: "Put the code in the body, open both the preview and the saved page, and click the link it renders.",
      },
      upload: {
        name: "File upload",
        hint: "Images or attachments",
        how: "Download the SVG file, upload it, then open the uploaded file’s direct URL in a new tab.",
      },
      initialData: {
        name: "Initial data in a script",
        hint: "Values the server inlines into a script tag",
        how: "Enter the code in the input that feeds that value, then reload the page.",
      },
      admin: {
        name: "Admin pages and logs",
        hint: "Support tickets or reports your team reviews later",
        how: "Submit the code as a ticket or report, then open the admin page that displays it.",
      },
    },
    runTitle: "2. Try each test code and mark the result",
    runLead:
      "The test code only navigates to the XSS Playground confirmation page. It doesn’t read cookies, storage, or input.",
    empty: "Select at least one feature above.",
    code: "Test code",
    copy: "Copy code",
    download: "Download SVG file",
    signs: {
      observe:
        "It ran if a link starting with “XSS Playground” appears at the top of the page.",
      move: "It ran if the page navigates to the XSS Playground confirmation page.",
      click:
        "It ran if clicking takes you to the XSS Playground confirmation page.",
    },
    resultLabel: "Result",
    results: { ran: "It ran", notRun: "It did not run" },
    ranNote: "Your input ran as code. Anyone else’s input could run here too.",
    defense: "See the fix",
    summaryTitle: "3. Result",
    waiting: {
      title: "Checked {count} of {total}",
      body: "Try the remaining test codes and mark each result.",
    },
    ran: {
      title: "The code ran in {count} of {total}",
      body: "These spots aren’t protected yet. Apply the fix, then retest with the same code.",
    },
    clear: {
      title: "The code did not run (checked: {total})",
      body: "This only covers the spots you tested. It doesn’t mean the whole site is safe. Use the prompt below to review the rest of your code.",
    },
    privacy:
      "Your results stay on this page. Nothing is saved or sent, and they’re gone when you reload.",
    aiTitle: "4. Check the code with an AI tool",
    aiLead:
      "This prompt is built from your results. Paste it into Claude Code or Codex with the XSS check skill installed to find the code behind each result and cover the spots you couldn’t test by hand.",
    promptLabel: "Prompt",
    promptCopy: "Copy prompt",
    skillLink: "Install the XSS check skill",
    scenariosLink: "See other scenarios",
    prompt: {
      lead: "Check this project for XSS. Here’s what I found with XSS Playground test codes.",
      ran: "The code ran in:",
      notRun: "The code did not run in:",
      untested: "Not checked yet:",
      fix: "Start with the places where it ran. Find the code that renders the input, and tell me the root cause and the smallest fix. Also find other places that render input the same way.",
      search:
        "Find the code that renders user input, including places I didn’t list.",
    },
  },
  ja: {
    seoTitle: "自分のサービスの XSS チェック - 防げているか確認する",
    seoDescription:
      "コメント、検索、プロフィールのリンク、ファイルアップロードなど、サービスにある機能を選ぶと、試す XSS テストコード、結果の見方、対策がわかります。無料、登録不要です。",
    title: "自分のサービスが XSS を防げているか確認する",
    summary:
      "サービスにある機能を選び、表示されたテストコードを開発環境で試します。実行されたかどうかを選ぶと、対策と AI ツールに貼り付けるプロンプトをまとめます。",
    scopeTitle: "テスト権限のある開発環境でのみ",
    scopeBody:
      "自分が管理する環境、または許可を得た環境で、テスト用アカウントを使って確認してください。本番環境や他者のサービスには使用しないでください。終わったら、保存したテストデータを削除してください。",
    pickTitle: "1. サービスにある機能を選ぶ",
    pickLead: "よくある機能を 3 つ、あらかじめ選択しています。",
    features: {
      post: {
        name: "コメント、投稿",
        hint: "投稿内容がほかのユーザーに表示される箇所",
        how: "投稿してから、その内容が表示されるページを開きます。一覧、詳細、編集のページが分かれている場合は、すべて開いてください。",
      },
      search: {
        name: "検索キーワード、URL パラメータ",
        hint: "検索キーワードや URL パラメータを画面に表示する箇所",
        how: "検索ボックスに入力して検索します。URL パラメータを表示するページなら、コードを URL エンコードしてパラメータの値に入れ、開いてください。",
      },
      link: {
        name: "リンクの入力欄",
        hint: "プロフィールのサイト URL、ボタンのリンク",
        how: "URL の入力欄に入れて保存し、画面に生成されたリンクをクリックします。",
      },
      refill: {
        name: "ニックネーム、再表示される入力欄",
        hint: "保存した値が入力欄に再表示される箇所",
        how: "値を保存し、編集ページをもう一度開きます。自動でフォーカスされない場合は、その入力欄をクリックしてください。",
      },
      markdown: {
        name: "Markdown エディタ",
        hint: "Markdown を HTML に変換して表示する箇所",
        how: "本文に入れ、プレビューと保存後のページをそれぞれ開いて、生成されたリンクをクリックします。",
      },
      upload: {
        name: "ファイルアップロード",
        hint: "画像や添付ファイルを受け付ける箇所",
        how: "SVG ファイルをダウンロードしてアップロードし、そのファイル自体の URL を新しいタブで開きます。",
      },
      initialData: {
        name: "script 内の初期データ",
        hint: "サーバーが script タグ内に値を埋め込む箇所",
        how: "その値の元になる入力欄に入れ、ページを再読み込みします。",
      },
      admin: {
        name: "管理画面、ログ",
        hint: "問い合わせや通報を社内で後から確認する箇所",
        how: "問い合わせや通報として送信し、その内容を表示する管理画面を開きます。",
      },
    },
    runTitle: "2. コードを試して結果を選ぶ",
    runLead:
      "テストコードは XSS Playground の確認ページに遷移するだけで、Cookie、ストレージ、入力内容は読み取りません。",
    empty: "上で確認する機能を 1 つ以上選んでください。",
    code: "テストコード",
    copy: "コードをコピー",
    download: "SVG をダウンロード",
    signs: {
      observe:
        "ページの先頭に「XSS Playground」で始まるリンクが表示されたら、実行されています。",
      move: "ページが XSS Playground の確認ページに遷移したら、実行されています。",
      click:
        "クリックして XSS Playground の確認ページに遷移したら、実行されています。",
    },
    resultLabel: "結果",
    results: { ran: "実行された", notRun: "実行されない" },
    ranNote:
      "入力がコードとして実行されました。ほかのユーザーが入力したコードも、ここで実行される可能性があります。",
    defense: "対策を見る",
    summaryTitle: "3. 結果",
    waiting: {
      title: "{total} か所中 {count} か所を確認しました",
      body: "残りもコードを試して、結果を選んでください。",
    },
    ran: {
      title: "{total} か所中 {count} か所で実行されました",
      body: "この箇所はまだ防げていません。対策に沿って修正し、同じコードでもう一度確認してください。",
    },
    clear: {
      title: "確認した {total} か所では実行されませんでした",
      body: "試した箇所だけの結果であり、サービス全体が安全という意味ではありません。残りは下のプロンプトでコードをチェックしてください。",
    },
    privacy:
      "選んだ結果はこのページにのみ保持されます。保存も送信もせず、再読み込みすると消えます。",
    aiTitle: "4. AI ツールでコードもチェックする",
    aiLead:
      "選んだ結果から作成したプロンプトです。XSS チェックスキルをインストールした Claude Code や Codex に貼り付けると、原因のコードや、手動では試せなかった箇所まで調べます。",
    promptLabel: "プロンプト",
    promptCopy: "プロンプトをコピー",
    skillLink: "XSS チェックスキルをインストール",
    scenariosLink: "ほかのシナリオも見る",
    prompt: {
      lead: "このプロジェクトの XSS をチェックして。XSS Playground のテストコードで確認した結果は次のとおり。",
      ran: "実行された箇所:",
      notRun: "実行されなかった箇所:",
      untested: "まだ確認していない箇所:",
      fix: "実行された箇所から、入力を出力しているコードを探して、原因と最小限の修正方法を教えて。同じ方法で出力しているほかの箇所も探して。",
      search: "ここに書いていない箇所も含めて、入力を出力するコードを探して。",
    },
  },
  zh: {
    seoTitle: "检测自己的网站能否防住 XSS",
    seoDescription:
      "选择网站已有的功能，例如评论、搜索、个人资料链接、文件上传，即可获得用于测试的 XSS 测试代码、结果判断方法和防御方法。免费，无需注册。",
    title: "检测你的网站能否防住 XSS",
    summary:
      "选择网站已有的功能，在开发环境中试用给出的测试代码。标记是否执行后，即可看到防御方法，以及可粘贴到 AI 工具的提示词。",
    scopeTitle: "仅限你有权测试的开发环境",
    scopeBody:
      "请在你自己管理或已获授权的环境中，用测试账号检测。不要用于生产环境或他人的网站。测试结束后请删除保存的测试数据。",
    pickTitle: "1. 选择网站已有的功能",
    pickLead: "已默认选中三个常见功能。",
    features: {
      post: {
        name: "评论、帖子",
        hint: "内容会展示给其他用户的地方",
        how: "提交后打开展示该内容的页面。如果列表页、详情页和编辑页是分开的，请逐一打开。",
      },
      search: {
        name: "搜索关键词、URL 参数",
        hint: "页面会回显搜索关键词或 URL 参数的地方",
        how: "在搜索框中输入并搜索。如果页面会回显 URL 参数，请将代码 URL 编码后作为参数值，再打开该 URL。",
      },
      link: {
        name: "链接输入框",
        hint: "个人资料的网站链接、按钮链接",
        how: "在填写 URL 的输入框中填入并保存，然后点击页面上生成的链接。",
      },
      refill: {
        name: "昵称、会回填的输入框",
        hint: "已保存的值会回填到输入框的地方",
        how: "保存该值后重新打开编辑页。如果输入框没有自动获得焦点，请点击它。",
      },
      markdown: {
        name: "Markdown 编辑器",
        hint: "把 Markdown 渲染成 HTML 的地方",
        how: "填入正文，分别打开预览和保存后的页面，然后点击生成的链接。",
      },
      upload: {
        name: "文件上传",
        hint: "上传图片或附件的地方",
        how: "下载 SVG 文件并上传，然后在新标签页中打开该文件的直链。",
      },
      initialData: {
        name: "script 中的初始数据",
        hint: "服务端把值写进 script 标签的地方",
        how: "将代码填入该值对应的输入框，然后刷新页面。",
      },
      admin: {
        name: "管理后台、日志",
        hint: "内部人员事后查看用户反馈或举报的地方",
        how: "以反馈或举报的形式提交，然后打开展示该内容的管理后台页面。",
      },
    },
    runTitle: "2. 试用代码并标记结果",
    runLead:
      "测试代码只会跳转到 XSS Playground 的确认页面，不会读取 Cookie、存储或输入内容。",
    empty: "请在上方至少选择一个要检测的功能。",
    code: "测试代码",
    copy: "复制代码",
    download: "下载 SVG 文件",
    signs: {
      observe: "如果页面顶部出现以“XSS Playground”开头的链接，说明代码已执行。",
      move: "如果页面跳转到 XSS Playground 的确认页面，说明代码已执行。",
      click: "如果点击后跳转到 XSS Playground 的确认页面，说明代码已执行。",
    },
    resultLabel: "结果",
    results: { ran: "已执行", notRun: "未执行" },
    ranNote: "输入被当作代码执行了。其他用户输入的代码也可能在这里执行。",
    defense: "查看防御方法",
    summaryTitle: "3. 结果",
    waiting: {
      title: "共 {total} 处，已检测 {count} 处",
      body: "请继续试用其余代码并标记结果。",
    },
    ran: {
      title: "共 {total} 处，其中 {count} 处执行了代码",
      body: "这些位置还没有防住。请按防御方法修复，再用同一段代码重新检测。",
    },
    clear: {
      title: "已检测的 {total} 处均未执行代码",
      body: "这只是你测试过的位置的结果，不代表整个网站都安全。其余部分请用下面的提示词检查代码。",
    },
    privacy: "标记的结果只保留在当前页面，不会保存或上传，刷新后即消失。",
    aiTitle: "4. 用 AI 工具进一步检查代码",
    aiLead:
      "这是根据你标记的结果生成的提示词。粘贴到已安装 XSS 检测技能的 Claude Code 或 Codex 中，即可定位相关代码，并覆盖你无法手动测试的位置。",
    promptLabel: "提示词",
    promptCopy: "复制提示词",
    skillLink: "安装 XSS 检测技能",
    scenariosLink: "查看其他场景",
    prompt: {
      lead: "请检查这个项目的 XSS。以下是我用 XSS Playground 测试代码得到的结果。",
      ran: "代码已执行的位置：",
      notRun: "代码未执行的位置：",
      untested: "尚未检测的位置：",
      fix: "请从代码已执行的位置开始，找到输出这些输入的代码，说明原因和最小的修复方法，并找出以相同方式输出的其他位置。",
      search: "请找出所有输出用户输入的代码，包括我没有列出的位置。",
    },
  },
};
