import type { TPlacement, TTestMode } from "@/entities/scenario";
import type { Locale } from "@/shared/config";

interface ITestCodeI18n {
  title: string;
  intro: string;
  copy: string;
  quickCopy: string;
  download: string;
  downloadHint: string;
  variantLabel: string;
  modes: Record<TTestMode, { name: string; description: string }>;
  placementHeading: string;
  placements: Record<TPlacement, string>;
  sampleHeading: string;
  expectedHeading: string;
  blockedHeading: string;
  sharedWarning: string;
  safety: string;
}

export const TEST_CODE_I18N: Record<Locale, ITestCodeI18n> = {
  ko: {
    title: "내 프로젝트에서 테스트하기",
    intro:
      "코드를 복사해 권한이 있는 개발 환경에 넣어 보세요. 실행되면 XSS Playground의 확인 화면으로 이어집니다.",
    copy: "테스트 코드 복사",
    quickCopy: "코드 복사",
    download: "테스트 파일 받기",
    downloadHint:
      "바로 해 보고 싶다면 파일을 받아 브라우저로 여세요. 취약한 자리에 코드를 넣어 둔 예제입니다.",
    variantLabel: "확인 방법",
    modes: {
      move: {
        name: "바로 이동",
        description: "코드가 실행되면 페이지가 확인 화면으로 이동합니다.",
      },
      click: {
        name: "눌러서 이동",
        description: "링크나 버튼을 누르면 확인 화면으로 이동합니다.",
      },
      observe: {
        name: "링크만 남기기",
        description:
          "페이지는 그대로 두고 확인 화면으로 가는 링크를 맨 위에 남깁니다.",
      },
    },
    placementHeading: "넣을 곳",
    placements: {
      html: "사용자 입력을 HTML로 그대로 출력하는 곳. 댓글, 게시글 본문, 검색어 표시 등",
      innerHTML:
        "입력값을 innerHTML로 넣는 곳. 주소의 해시나 검색어를 화면에 보여 주는 코드 등",
      jsString:
        "script 안의 문자열에 입력값이 들어가는 곳. 서버가 초기 데이터를 심는 코드 등",
      style:
        "style 태그 안에 입력값이 들어가는 곳. 사용자 테마, 프로필 색상 등",
      attribute:
        "태그의 속성값에 입력값이 들어가는 곳. 닉네임, 검색 입력칸의 value 등",
      markdown: "Markdown을 입력받아 HTML로 바꾸는 곳. 댓글, 문서 편집기 등",
      svgFile: "파일 업로드. 아래 코드를 SVG 파일로 저장해 올리세요",
    },
    sampleHeading: "취약한 코드 예시",
    expectedHeading: "실행되면",
    blockedHeading: "아무 일도 없거나 막혔다면",
    sharedWarning:
      "저장되는 화면에 넣으면 그 화면을 여는 다른 사람도 함께 이동합니다. 여럿이 쓰는 환경에서는 ‘링크만 남기기’를 고르세요.",
    safety:
      "쿠키, 저장소 값, 입력값은 읽지 않습니다. 시나리오 이름, 실행된 사이트 주소, 결과만 확인 화면에 전달합니다. 사이트 주소는 서버로 가지 않는 # 뒤에 둡니다. 다만 다른 링크를 누를 때처럼 브라우저가 이전 페이지 주소(Referer)를 보낼 수 있습니다.",
  },
  en: {
    title: "Test it in your project",
    intro:
      "Copy the code into a development environment you are authorized to test. If it runs, it leads you to the XSS Playground confirmation page.",
    copy: "Copy test code",
    quickCopy: "Copy code",
    download: "Download test file",
    downloadHint:
      "To try it right away, download the file and open it in your browser. It has the code already placed in a vulnerable spot.",
    variantLabel: "How to confirm",
    modes: {
      move: {
        name: "Navigate",
        description:
          "When the code runs, the page goes to the confirmation page.",
      },
      click: {
        name: "Click to navigate",
        description: "Click the link or button to go to the confirmation page.",
      },
      observe: {
        name: "Leave a link",
        description:
          "The page stays put and a link to the confirmation page appears at the top.",
      },
    },
    placementHeading: "Where to put it",
    placements: {
      html: "Anywhere user input is output as raw HTML, such as comments, post bodies, or search terms",
      innerHTML:
        "Anywhere a value goes into innerHTML, such as code that displays the URL hash or query",
      jsString:
        "Inside a string in a script block, such as server-injected initial data",
      style: "Inside a style element, such as custom themes or profile colors",
      attribute:
        "Inside an attribute value, such as a nickname or the value of a search field",
      markdown:
        "Anywhere Markdown becomes HTML, such as comments or document editors",
      svgFile:
        "A file upload. Save the code below as an SVG file and upload it",
    },
    sampleHeading: "Example of vulnerable code",
    expectedHeading: "If it runs",
    blockedHeading: "If nothing happens or it is blocked",
    sharedWarning:
      "If the code is saved, everyone who opens that screen is navigated too. In a shared environment, choose “Leave a link”.",
    safety:
      "It never reads cookies, stored values, or user input. It passes on only the scenario name, the site address, and the result. The address stays after the #, which is not sent to our server. As with any link, your browser may still send the previous page’s address (Referer).",
  },
  ja: {
    title: "自分のプロジェクトで試す",
    intro:
      "コードをコピーして、テストの権限がある開発環境に入れてください。実行されると XSS Playground の確認ページにつながります。",
    copy: "テストコードをコピー",
    quickCopy: "コードをコピー",
    download: "テストファイルを保存",
    downloadHint:
      "すぐに試すには、ファイルを保存してブラウザーで開きます。脆弱な場所にコードを入れた例です。",
    variantLabel: "確認方法",
    modes: {
      move: {
        name: "すぐに移動",
        description: "コードが実行されると、確認ページに移動します。",
      },
      click: {
        name: "押して移動",
        description: "リンクかボタンを押すと、確認ページに移動します。",
      },
      observe: {
        name: "リンクを残す",
        description:
          "ページはそのままで、確認ページへのリンクを先頭に表示します。",
      },
    },
    placementHeading: "入れる場所",
    placements: {
      html: "ユーザー入力を HTML としてそのまま出力する場所。コメント、投稿の本文、検索語の表示など",
      innerHTML:
        "値を innerHTML に渡す場所。URL のハッシュやクエリを表示するコードなど",
      jsString:
        "script 内の文字列に値が入る場所。サーバーが初期データを埋め込むコードなど",
      style:
        "style 要素の中に値が入る場所。テーマのカスタマイズ、プロフィールの色など",
      attribute:
        "タグの属性値に値が入る場所。ニックネーム、検索欄の value など",
      markdown: "Markdown を HTML に変換する場所。コメント、文書エディターなど",
      svgFile:
        "ファイルのアップロード。下のコードを SVG ファイルとして保存し、アップロードします",
    },
    sampleHeading: "脆弱なコードの例",
    expectedHeading: "実行されると",
    blockedHeading: "何も起きない、または止められた場合",
    sharedWarning:
      "保存される画面に入れると、その画面を開いたほかの人も移動します。複数人で使う環境では「リンクを残す」を選んでください。",
    safety:
      "Cookie、ストレージの値、入力内容は読みません。渡すのはシナリオ名、実行されたサイトのアドレス、結果だけです。アドレスはサーバーに送信されない # の後ろに置きます。ただし通常のリンクと同じく、ブラウザーが直前のページのアドレス（Referer）を送ることがあります。",
  },
  zh: {
    title: "在您的项目中测试",
    intro:
      "复制代码，放入您有权测试的开发环境。代码运行后会带您进入 XSS Playground 的确认页面。",
    copy: "复制测试代码",
    quickCopy: "复制代码",
    download: "下载测试文件",
    downloadHint:
      "想立即尝试，请下载文件并用浏览器打开。代码已放在存在漏洞的位置。",
    variantLabel: "确认方式",
    modes: {
      move: {
        name: "直接跳转",
        description: "代码运行后，页面会跳转到确认页面。",
      },
      click: {
        name: "点击后跳转",
        description: "点击链接或按钮后，会跳转到确认页面。",
      },
      observe: {
        name: "只留下链接",
        description: "页面保持不变，并在顶部显示前往确认页面的链接。",
      },
    },
    placementHeading: "放在哪里",
    placements: {
      html: "将用户输入直接输出为 HTML 的位置，例如评论、文章正文、搜索词显示",
      innerHTML: "将值写入 innerHTML 的位置，例如显示 URL 哈希或查询参数的代码",
      jsString: "值进入 script 内字符串的位置，例如服务器写入初始数据的代码",
      style: "值进入 style 标签的位置，例如自定义主题、个人资料颜色",
      attribute: "值进入标签属性的位置，例如昵称、搜索框的 value",
      markdown: "将 Markdown 转换为 HTML 的位置，例如评论、文档编辑器",
      svgFile: "文件上传。请将下面的代码保存为 SVG 文件后上传",
    },
    sampleHeading: "存在漏洞的代码示例",
    expectedHeading: "如果运行",
    blockedHeading: "如果没有反应或被拦截",
    sharedWarning:
      "如果代码会被保存，打开该页面的其他人也会跳转。在多人共用的环境中，请选择“只留下链接”。",
    safety:
      "不会读取 Cookie、存储的值或用户输入。只传递场景名称、运行所在的网站地址和结果。地址放在不会发送到服务器的 # 之后。不过与点击普通链接一样，浏览器可能会发送上一页的地址（Referer）。",
  },
};
