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
      "댓글, 검색, 프로필 링크, 파일 업로드처럼 내 서비스에 있는 기능을 고르면 넣어 볼 XSS 테스트 코드와 결과를 읽는 법, 막는 법을 알려 줍니다. 무료이고 가입이 필요 없습니다.",
    title: "내 서비스가 XSS를 막고 있는지 확인하기",
    summary:
      "서비스에 있는 기능을 고르고, 나온 코드를 개발 환경에 넣어 봅니다. 실행됐는지 표시하면 막는 법과 AI 도구에 붙여 넣을 요청까지 정리해 드립니다.",
    scopeTitle: "권한이 있는 개발 환경에서만",
    scopeBody:
      "직접 관리하거나 허가받은 환경에서 테스트 계정으로 확인하세요. 운영 서버나 다른 사람의 서비스에는 넣지 마세요. 끝나면 저장한 테스트 글을 지우세요.",
    pickTitle: "1. 내 서비스에 있는 기능 고르기",
    pickLead: "흔한 기능 세 가지를 먼저 골라 두었습니다.",
    features: {
      post: {
        name: "댓글, 게시글",
        hint: "쓴 글을 다른 사람이 보는 곳",
        how: "글을 등록하고, 그 글이 보이는 화면을 엽니다. 목록, 상세, 수정 화면이 따로 있으면 모두 열어 보세요.",
      },
      search: {
        name: "검색어, 주소의 값",
        hint: "검색어나 주소의 값을 화면에 보여 주는 곳",
        how: "검색창에 넣고 검색합니다. 주소의 값을 화면에 쓰는 곳이면 코드를 URL 인코딩해 그 자리에 넣고 여세요.",
      },
      link: {
        name: "링크 입력칸",
        hint: "프로필의 홈페이지 주소, 버튼 링크",
        how: "주소를 적는 칸에 넣고 저장한 뒤, 화면에 만들어진 링크를 누릅니다.",
      },
      refill: {
        name: "닉네임, 다시 채워지는 입력칸",
        hint: "저장한 값이 입력칸에 다시 나오는 곳",
        how: "값을 저장하고 수정 화면을 다시 엽니다. 자동으로 초점이 가지 않으면 그 입력칸을 눌러 보세요.",
      },
      markdown: {
        name: "Markdown 편집기",
        hint: "Markdown을 HTML로 바꿔 보여 주는 곳",
        how: "본문에 넣고 미리보기와 저장한 화면을 각각 연 뒤, 만들어진 링크를 누릅니다.",
      },
      upload: {
        name: "파일 업로드",
        hint: "이미지나 첨부 파일을 받는 곳",
        how: "SVG 파일을 받아 올린 뒤, 올라간 파일의 원본 주소를 새 탭에서 엽니다.",
      },
      initialData: {
        name: "script 안의 초기 데이터",
        hint: "서버가 script 태그 안에 값을 적어 주는 곳",
        how: "그 값의 바탕이 되는 입력에 넣고 화면을 새로 엽니다.",
      },
      admin: {
        name: "관리자 화면, 로그",
        hint: "문의나 신고를 내부에서 나중에 보는 곳",
        how: "문의나 신고로 보낸 뒤, 그 내용을 보여 주는 관리자 화면을 엽니다.",
      },
    },
    runTitle: "2. 코드를 넣고 결과 표시하기",
    runLead:
      "코드는 XSS Playground의 확인 화면으로 이어질 뿐이고, 쿠키나 저장소, 입력값을 읽지 않습니다.",
    empty: "위에서 확인할 기능을 하나 이상 골라 주세요.",
    code: "넣을 코드",
    copy: "코드 복사",
    download: "SVG 파일 받기",
    signs: {
      observe:
        "화면 맨 위에 “XSS Playground”로 시작하는 링크가 나타나면 실행된 것입니다.",
      move: "페이지가 XSS Playground 확인 화면으로 이동하면 실행된 것입니다.",
      click: "눌렀을 때 XSS Playground 확인 화면으로 이동하면 실행된 것입니다.",
    },
    resultLabel: "결과",
    results: { ran: "실행됨", notRun: "실행 안 됨" },
    ranNote:
      "입력이 코드로 실행됐습니다. 다른 사람이 넣은 코드도 이 자리에서 실행될 수 있습니다.",
    defense: "막는 법 보기",
    summaryTitle: "3. 결과",
    waiting: {
      title: "{total}곳 중 {count}곳을 확인했습니다",
      body: "남은 곳도 코드를 넣고 결과를 표시하세요.",
    },
    ran: {
      title: "{total}곳 중 {count}곳에서 실행됐습니다",
      body: "이 자리는 아직 막지 못하고 있습니다. 막는 법대로 고친 뒤 같은 코드로 다시 확인하세요.",
    },
    clear: {
      title: "확인한 {total}곳에서는 실행되지 않았습니다",
      body: "넣어 본 자리에서만 확인한 결과이며, 서비스 전체가 안전하다는 뜻은 아닙니다. 나머지는 아래 요청으로 코드를 점검해 보세요.",
    },
    privacy:
      "표시한 결과는 이 화면에만 있습니다. 저장하거나 보내지 않으며, 새로 고치면 사라집니다.",
    aiTitle: "4. AI 도구로 코드까지 점검하기",
    aiLead:
      "표시한 결과로 만든 요청입니다. XSS 점검 스킬을 설치한 Claude Code나 Codex에 붙여 넣으면 원인이 되는 코드와 직접 넣어 보지 못한 자리까지 살펴봅니다.",
    promptLabel: "프롬프트",
    promptCopy: "요청 복사",
    skillLink: "XSS 점검 스킬 설치하기",
    scenariosLink: "다른 시나리오도 보기",
    prompt: {
      lead: "이 프로젝트의 XSS를 점검해 줘. XSS Playground 테스트 코드로 직접 확인한 결과는 아래와 같아.",
      ran: "실행된 곳:",
      notRun: "실행되지 않은 곳:",
      untested: "아직 확인하지 않은 곳:",
      fix: "실행된 곳부터 입력이 출력되는 코드를 찾아 원인과 가장 작은 수정 방법을 알려 줘. 같은 방식으로 출력하는 다른 곳도 찾아 줘.",
      search: "내가 적지 않은 곳까지 포함해 입력이 출력되는 코드를 찾아 줘.",
    },
  },
  en: {
    seoTitle: "XSS Check for Your Site - See What Gets Through",
    seoDescription:
      "Pick the features your site has, such as comments, search, profile links, or file uploads. Get the XSS test code to try, how to read the result, and how to fix it. Free, no sign-up.",
    title: "Check whether your site blocks XSS",
    summary:
      "Pick the features your site has and try each code in your development environment. Mark whether it ran, and you get the fix and a request to paste into your AI tool.",
    scopeTitle: "Only in a development environment you may test",
    scopeBody:
      "Use a test account in an environment you control or have permission to test. Never use production or someone else’s site. Delete the test entries when you finish.",
    pickTitle: "1. Pick the features your site has",
    pickLead: "Three common features are already selected.",
    features: {
      post: {
        name: "Comments and posts",
        hint: "Text that other people read",
        how: "Submit the code as a post, then open the page that shows it. If the list, detail, and edit pages are separate, open each one.",
      },
      search: {
        name: "Search terms and URL values",
        hint: "Pages that display a search term or URL value",
        how: "Enter the code in the search box and search. If the page displays a value from its URL, URL-encode the code, put it there, and open the address.",
      },
      link: {
        name: "Link fields",
        hint: "Profile website, button link",
        how: "Save the code in the field that takes an address, then click the link the page creates.",
      },
      refill: {
        name: "Nicknames and refilled fields",
        hint: "Saved values shown again in an input",
        how: "Save the value and reopen the edit page. If the field is not focused automatically, click it.",
      },
      markdown: {
        name: "Markdown editor",
        hint: "Markdown shown as HTML",
        how: "Put the code in the body, open both the preview and the saved page, and click the link it creates.",
      },
      upload: {
        name: "File upload",
        hint: "Images or attachments",
        how: "Download the SVG file, upload it, then open the uploaded file’s own address in a new tab.",
      },
      initialData: {
        name: "Initial data in a script",
        hint: "Values the server writes inside a script tag",
        how: "Enter the code in the input behind that value, then reload the page.",
      },
      admin: {
        name: "Admin pages and logs",
        hint: "Inquiries or reports your team reads later",
        how: "Send the code as an inquiry or report, then open the admin page that shows it.",
      },
    },
    runTitle: "2. Try each code and mark the result",
    runLead:
      "The code only leads to the XSS Playground confirmation page. It does not read cookies, storage, or input.",
    empty: "Select at least one feature above.",
    code: "Code to insert",
    copy: "Copy code",
    download: "Download SVG file",
    signs: {
      observe:
        "It ran if a link starting with “XSS Playground” appears at the top of the page.",
      move: "It ran if the page goes to the XSS Playground confirmation page.",
      click:
        "It ran if clicking takes you to the XSS Playground confirmation page.",
    },
    resultLabel: "Result",
    results: { ran: "It ran", notRun: "It did not run" },
    ranNote:
      "The input ran as code. Code entered by someone else could run here too.",
    defense: "See the fix",
    summaryTitle: "3. Result",
    waiting: {
      title: "Checked {count} of {total}",
      body: "Try the remaining codes and mark each result.",
    },
    ran: {
      title: "The code ran in {count} of {total}",
      body: "These places are not protected yet. Apply the fix, then try the same code again.",
    },
    clear: {
      title: "The code did not run (checked: {total})",
      body: "This covers only the places you tried. It does not mean the whole site is safe. Use the request below to check the rest in your code.",
    },
    privacy:
      "Your results stay on this page. They are not saved or sent, and they disappear when you reload.",
    aiTitle: "4. Check the code with an AI tool",
    aiLead:
      "This request is built from your results. Paste it into Claude Code or Codex with the XSS check skill installed to look for the code behind each result and the places you could not try by hand.",
    promptLabel: "Prompt",
    promptCopy: "Copy request",
    skillLink: "Install the XSS check skill",
    scenariosLink: "See other scenarios",
    prompt: {
      lead: "Check this project for XSS. Here is what I found by trying XSS Playground test codes.",
      ran: "The code ran in:",
      notRun: "The code did not run in:",
      untested: "Not checked yet:",
      fix: "Start with the places where it ran. Find the code that outputs the input, and tell me the cause and the smallest fix. Also find other places that output input the same way.",
      search:
        "Find the code that outputs user input, including places I did not list.",
    },
  },
  ja: {
    seoTitle: "自分のサービスの XSS チェック - 防げているか確認する",
    seoDescription:
      "コメント、検索、プロフィールのリンク、ファイルのアップロードなど、サービスにある機能を選ぶと、試す XSS テストコード、結果の見方、防ぎ方がわかります。無料、登録不要です。",
    title: "自分のサービスが XSS を防げているか確認する",
    summary:
      "サービスにある機能を選び、表示されたコードを開発環境で試します。実行されたかどうかを選ぶと、防ぎ方と AI ツールに貼り付ける依頼文をまとめます。",
    scopeTitle: "権限のある開発環境だけで",
    scopeBody:
      "自分が管理する環境、または許可された環境で、テスト用アカウントを使って確認してください。本番環境やほかの人のサービスには入れないでください。終わったら保存したテスト投稿を削除してください。",
    pickTitle: "1. サービスにある機能を選ぶ",
    pickLead: "よくある機能を 3 つ、先に選んであります。",
    features: {
      post: {
        name: "コメント、投稿",
        hint: "書いた内容をほかの人が見る場所",
        how: "投稿してから、その内容が表示されるページを開きます。一覧、詳細、編集のページが分かれている場合は、すべて開いてください。",
      },
      search: {
        name: "検索語、URL の値",
        hint: "検索語や URL の値を画面に表示する場所",
        how: "検索欄に入れて検索します。URL の値を表示するページなら、コードを URL エンコードしてその位置に入れ、開いてください。",
      },
      link: {
        name: "リンクの入力欄",
        hint: "プロフィールのサイト URL、ボタンのリンク",
        how: "URL を入力する欄に入れて保存し、画面に作られたリンクを押します。",
      },
      refill: {
        name: "ニックネーム、再表示される入力欄",
        hint: "保存した値が入力欄に再び表示される場所",
        how: "値を保存し、編集ページをもう一度開きます。自動でフォーカスされない場合は、その入力欄を押してください。",
      },
      markdown: {
        name: "Markdown エディター",
        hint: "Markdown を HTML に変換して表示する場所",
        how: "本文に入れ、プレビューと保存後のページをそれぞれ開いて、作られたリンクを押します。",
      },
      upload: {
        name: "ファイルのアップロード",
        hint: "画像や添付ファイルを受け取る場所",
        how: "SVG ファイルを保存してアップロードし、そのファイル自体の URL を新しいタブで開きます。",
      },
      initialData: {
        name: "script 内の初期データ",
        hint: "サーバーが script タグの中に値を書き込む場所",
        how: "その値のもとになる入力に入れ、ページを開き直します。",
      },
      admin: {
        name: "管理画面、ログ",
        hint: "問い合わせや報告を社内で後から見る場所",
        how: "問い合わせや報告として送り、その内容を表示する管理画面を開きます。",
      },
    },
    runTitle: "2. コードを試して結果を選ぶ",
    runLead:
      "コードは XSS Playground の確認ページにつながるだけで、Cookie、ストレージ、入力内容は読みません。",
    empty: "上で確認する機能を 1 つ以上選んでください。",
    code: "入れるコード",
    copy: "コードをコピー",
    download: "SVG ファイルを保存",
    signs: {
      observe:
        "画面の先頭に「XSS Playground」で始まるリンクが現れたら、実行されています。",
      move: "ページが XSS Playground の確認ページに移動したら、実行されています。",
      click:
        "押して XSS Playground の確認ページに移動したら、実行されています。",
    },
    resultLabel: "結果",
    results: { ran: "実行された", notRun: "実行されない" },
    ranNote:
      "入力がコードとして実行されました。ほかの人が入れたコードもここで実行される可能性があります。",
    defense: "防ぎ方を見る",
    summaryTitle: "3. 結果",
    waiting: {
      title: "{total} か所中 {count} か所を確認しました",
      body: "残りもコードを試して、結果を選んでください。",
    },
    ran: {
      title: "{total} か所中 {count} か所で実行されました",
      body: "この場所はまだ防げていません。防ぎ方に沿って直し、同じコードでもう一度確認してください。",
    },
    clear: {
      title: "確認した {total} か所では実行されませんでした",
      body: "試した場所だけの結果で、サービス全体が安全という意味ではありません。残りは下の依頼文でコードをチェックしてください。",
    },
    privacy:
      "選んだ結果はこの画面にだけあります。保存も送信もせず、再読み込みすると消えます。",
    aiTitle: "4. AI ツールでコードもチェックする",
    aiLead:
      "選んだ結果から作った依頼文です。XSS チェックスキルを入れた Claude Code や Codex に貼り付けると、原因のコードや、手では試せなかった場所まで調べます。",
    promptLabel: "プロンプト",
    promptCopy: "依頼文をコピー",
    skillLink: "XSS チェックスキルを入れる",
    scenariosLink: "ほかのシナリオも見る",
    prompt: {
      lead: "このプロジェクトの XSS をチェックして。XSS Playground のテストコードで確認した結果は次のとおり。",
      ran: "実行された場所:",
      notRun: "実行されなかった場所:",
      untested: "まだ確認していない場所:",
      fix: "実行された場所から、入力を出力しているコードを探して、原因と最小の修正方法を教えて。同じ方法で出力しているほかの場所も探して。",
      search: "ここに書いていない場所も含めて、入力を出力するコードを探して。",
    },
  },
  zh: {
    seoTitle: "检查自己的网站能否防住 XSS",
    seoDescription:
      "选择网站中已有的功能，例如评论、搜索、个人资料链接、文件上传，即可获得要尝试的 XSS 测试代码、结果的判断方法和防护方法。免费，无需注册。",
    title: "检查您的网站能否防住 XSS",
    summary:
      "选择网站中已有的功能，在开发环境中尝试给出的代码。标记是否运行后，即可看到防护方法，以及可粘贴到 AI 工具的请求。",
    scopeTitle: "仅限您有权测试的开发环境",
    scopeBody:
      "请在您管理或已获授权的环境中使用测试账号检查。不要用于生产环境或他人的网站。完成后请删除保存的测试内容。",
    pickTitle: "1. 选择网站中已有的功能",
    pickLead: "已预先选好三个常见功能。",
    features: {
      post: {
        name: "评论、帖子",
        hint: "内容会被其他人看到的地方",
        how: "提交后打开显示该内容的页面。如果列表、详情和编辑页面是分开的，请逐一打开。",
      },
      search: {
        name: "搜索词、网址中的值",
        hint: "页面上显示搜索词或网址参数的地方",
        how: "在搜索框中输入并搜索。如果页面会显示网址中的值，请将代码进行 URL 编码后放到该位置再打开。",
      },
      link: {
        name: "链接输入框",
        hint: "个人资料的网站地址、按钮链接",
        how: "在填写网址的输入框中保存代码，然后点击页面上生成的链接。",
      },
      refill: {
        name: "昵称、会回填的输入框",
        hint: "保存的值再次显示在输入框中的地方",
        how: "保存该值后重新打开编辑页面。如果没有自动获得焦点，请点击该输入框。",
      },
      markdown: {
        name: "Markdown 编辑器",
        hint: "将 Markdown 转换为 HTML 显示的地方",
        how: "放入正文，分别打开预览和保存后的页面，然后点击生成的链接。",
      },
      upload: {
        name: "文件上传",
        hint: "接收图片或附件的地方",
        how: "下载 SVG 文件并上传，然后在新标签页中打开该文件本身的地址。",
      },
      initialData: {
        name: "script 中的初始数据",
        hint: "服务器在 script 标签中写入值的地方",
        how: "将代码填入该值对应的输入，然后重新打开页面。",
      },
      admin: {
        name: "管理后台、日志",
        hint: "内部人员稍后查看咨询或举报的地方",
        how: "以咨询或举报的形式发送，然后打开显示该内容的管理后台页面。",
      },
    },
    runTitle: "2. 尝试代码并标记结果",
    runLead:
      "代码只会通向 XSS Playground 的确认页面，不会读取 Cookie、存储或输入内容。",
    empty: "请在上方至少选择一个要检查的功能。",
    code: "要放入的代码",
    copy: "复制代码",
    download: "下载 SVG 文件",
    signs: {
      observe: "如果页面顶部出现以“XSS Playground”开头的链接，说明代码已运行。",
      move: "如果页面跳转到 XSS Playground 的确认页面，说明代码已运行。",
      click: "如果点击后跳转到 XSS Playground 的确认页面，说明代码已运行。",
    },
    resultLabel: "结果",
    results: { ran: "已运行", notRun: "未运行" },
    ranNote: "输入被当作代码运行了。其他人输入的代码也可能在这里运行。",
    defense: "查看防护方法",
    summaryTitle: "3. 结果",
    waiting: {
      title: "共 {total} 处，已检查 {count} 处",
      body: "请继续尝试其余代码并标记结果。",
    },
    ran: {
      title: "共 {total} 处，其中 {count} 处运行了代码",
      body: "这些位置尚未得到防护。请按防护方法修复，再用相同的代码重新检查。",
    },
    clear: {
      title: "已检查的 {total} 处均未运行代码",
      body: "这只是您尝试过的位置的结果，并不代表整个网站都安全。其余部分请用下面的请求检查代码。",
    },
    privacy: "标记的结果只保留在此页面，不会保存或发送，刷新后即消失。",
    aiTitle: "4. 用 AI 工具进一步检查代码",
    aiLead:
      "这是根据您标记的结果生成的请求。粘贴到已安装 XSS 检查技能的 Claude Code 或 Codex 中，即可查找相关代码，以及您无法手动尝试的位置。",
    promptLabel: "提示词",
    promptCopy: "复制请求",
    skillLink: "安装 XSS 检查技能",
    scenariosLink: "查看其他场景",
    prompt: {
      lead: "请检查这个项目的 XSS。以下是我用 XSS Playground 测试代码得到的结果。",
      ran: "代码运行了的位置：",
      notRun: "代码未运行的位置：",
      untested: "尚未检查的位置：",
      fix: "请从运行了代码的位置开始，找到输出这些输入的代码，说明原因和最小的修复方法，并找出以相同方式输出的其他位置。",
      search: "请找出所有输出用户输入的代码，包括我没有列出的位置。",
    },
  },
};
