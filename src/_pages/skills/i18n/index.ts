import type { Locale } from "@/shared/config";
import type { TSharedFileId } from "../model/files";

interface IStep {
  title: string;
  body: string;
}

interface IReportRow {
  term: string;
  body?: string;
  /** 코드 글꼴로 보여 줄 값 */
  code?: string;
  tone?: "danger" | "ok";
}

export interface ISkillsI18n {
  seoTitle: string;
  seoDescription: string;
  title: string;
  summary: string;
  files: {
    title: string;
    descriptions: Record<TSharedFileId, string>;
    copy: string;
    download: string;
    hint: string;
    manual: string;
    manualOther: string;
  };
  install: {
    title: string;
    toolLabel: string;
    otherTool: string;
    lead: string;
    after: string;
    copy: string;
    web: string;
    webLabel: string;
    codex: string;
    codexAfter: string;
    other: string;
    chatgpt: string;
    chatgptFile: string;
    chatgptLink: string;
    commandLabel: string;
  };
  prompts: {
    title: string;
    lead: string;
    label: string;
    copy: string;
    items: string[];
  };
  report: {
    title: string;
    lead: string;
    badge: string;
    claim: string;
    rows: IReportRow[];
    defense: string;
  };
  flow: {
    title: string;
    steps: IStep[];
    check: string;
    scenarios: string;
    simulator: string;
  };
  notes: { title: string; items: string[]; license: string; github: string };
}

export const I18N: Record<Locale, ISkillsI18n> = {
  ko: {
    seoTitle: "Claude Code와 Codex용 XSS 점검 스킬·플러그인",
    seoDescription:
      "Claude Code, Codex, Cursor 같은 AI 코딩 도구로 내 코드의 XSS 취약점을 점검하는 무료 오픈소스 스킬입니다. 플러그인 명령 한 줄로 설치하고, 찾은 곳마다 테스트 코드와 막는 법을 받습니다.",
    title: "XSS 점검 스킬",
    summary:
      "내 코드에서 XSS를 찾고, 개발 환경에서 정말 실행되는지 무해한 테스트 코드로 확인한 뒤, 막는 법까지 보고서로 정리합니다. Claude Code, Codex, Cursor 같은 AI 코딩 도구에 설치해 씁니다.",
    files: {
      title: "파일로 직접 설치",
      descriptions: {
        skill: "점검 방법이 담긴 스킬입니다. 이 파일 하나로 동작합니다.",
        agent:
          "Claude Code용 읽기 전용 에이전트입니다. SKILL.md와 함께 쓰고, 코드는 고치지 않습니다.",
      },
      copy: "복사",
      download: "다운로드",
      hint: "플러그인을 쓰지 않을 때",
      manual:
        "플러그인을 쓰지 않으려면 파일 두 개를 직접 넣습니다. Claude Code는 프로젝트 폴더에서 아래 명령을 실행합니다. 모든 프로젝트에서 쓰려면 .claude를 ~/.claude로 바꾸세요.",
      manualOther:
        "스킬을 지원하지 않는 도구에서는 SKILL.md를 프로젝트에 두고 “SKILL.md 읽고 따라 줘”라고 요청하세요.",
    },
    install: {
      title: "설치",
      toolLabel: "사용하는 도구",
      otherTool: "다른 도구",
      lead: "Claude Code에 아래 명령을 입력합니다. 스킬과 읽기 전용 에이전트가 함께 설치됩니다.",
      after: "Claude Code 2.1.275보다 낮은 버전은 먼저 업데이트하세요.",
      commandLabel: "터미널",
      copy: "복사",
      web: "claude.ai와 Cowork에서는 사용자 지정 > 플러그인에서 추가 > 마켓플레이스 추가를 고르고 아래 저장소를 넣은 뒤 XSS Playground를 설치합니다. 저장소에서 바로 설치하며 모든 요금제에서 됩니다. 회사 계정은 관리자가 막아 두었을 수 있습니다. claude.ai 채팅에서는 스킬만 동작합니다.",
      webLabel: "저장소",
      codex: "OpenAI Codex는 터미널에서 아래 명령을 실행합니다.",
      codexAfter: "설치한 뒤 새 세션을 여세요. Codex에서는 스킬만 동작합니다.",
      other:
        "Cursor처럼 Agent Skills를 지원하는 도구에는 공개 도구인 skills CLI로 설치합니다. 이 도구는 익명 설치 통계를 skills.sh로 보냅니다.",
      chatgpt:
        "ChatGPT는 Business, Enterprise, Healthcare, Edu 요금제에서 관리자가 스킬 업로드를 허용한 경우 SKILL.md를 받아 추가합니다.",
      chatgptFile: "SKILL.md 받기",
      chatgptLink: "ChatGPT 스킬 안내",
    },
    prompts: {
      title: "요청",
      lead: "설치한 도구에 이렇게 요청합니다. 두 번째처럼 개발 서버 주소를 주면 실제로 실행되는지도 확인합니다.",
      label: "프롬프트",
      copy: "복사",
      items: [
        "이 프로젝트 XSS 점검해 줘.",
        "댓글 기능 XSS 점검하고, http://localhost:3000 에서 실제로 실행되는지도 확인해 줘.",
        "방금 넣은 XSS 테스트 코드가 댓글에서 실행됐어. 원인을 찾아 고치고, 같은 코드로 다시 확인해 줘.",
      ],
    },
    report: {
      title: "받는 보고서",
      lead: "찾은 곳마다 아래 항목을 채워 줍니다. 이해를 돕기 위해 만든 예시입니다. 코드는 고쳐 달라고 요청할 때만 고칩니다.",
      badge: "예시",
      claim:
        "댓글 작성자가 넣은 HTML이 댓글을 보는 다른 사용자의 브라우저에서 실행됩니다.",
      rows: [
        { term: "위치", code: "src/comments/CommentBody.tsx:18" },
        {
          term: "경로",
          code: "POST /api/comments → DB → dangerouslySetInnerHTML",
        },
        {
          term: "테스트 코드",
          body: "댓글 입력란에 등록",
          code: '<img src=x onerror="…">',
        },
        {
          term: "상태",
          body: "실행됨. 테스트 코드가 만든 링크가 화면에 나타났습니다.",
          tone: "danger",
        },
        { term: "심각도", body: "높음. 댓글을 보기만 해도 실행됩니다." },
        {
          term: "최소 수정",
          body: "HTML 대신 글자로 출력합니다.",
          code: "{comment.text}",
        },
        {
          term: "고친 뒤",
          body: "글자로 표시됨. 같은 테스트 코드가 실행되지 않습니다.",
          tone: "ok",
        },
      ],
      defense: "이 시나리오의 막는 법 보기",
    },
    flow: {
      title: "테스트 흐름",
      steps: [
        {
          title: "점검",
          body: "화면 코드와 서버 코드에서 입력이 출력되는 곳까지 따라가고 오탐을 거릅니다. 화면 코드가 없는 API는 HTML이 담겨 나갈 수 있는 값을 “확인 필요”로 적습니다.",
        },
        {
          title: "테스트 코드",
          body: "찾은 곳마다 출력 위치에 맞는 무해한 테스트 코드를 줍니다. 로컬이나 개발 환경에 넣습니다.",
        },
        {
          title: "도착 화면",
          body: "코드가 실행되면 XSS Playground의 도착 화면이 열리거나 그곳으로 가는 링크가 생깁니다.",
        },
        {
          title: "막는 법",
          body: "보고서에 있는 시나리오 링크의 막는 법대로 고치고, 같은 코드로 다시 확인합니다.",
        },
      ],
      check: "기능을 골라 직접 확인하기",
      scenarios: "시나리오 보기",
      simulator: "시뮬레이터에서 먼저 실행해 보기",
    },
    notes: {
      title: "알아 둘 것",
      items: [
        "XSS만 봅니다. AI가 코드를 읽고 판단하므로 놓치거나 틀릴 수 있습니다.",
        "작은 예제로 시험했을 때는 스킬 없이도 취약점을 모두 찾았습니다. 달라지는 것은 일정한 형식의 보고서와 테스트 방법입니다.",
        "테스트 코드는 쿠키, 저장소, 입력값을 읽거나 보내지 않습니다. 소스 코드와 점검 결과도 XSS Playground로 보내지 않습니다. AI 도구가 코드를 다루는 방식은 그 도구의 정책을 따릅니다.",
        "도착 화면을 열면 브라우저가 xss-playground.com에 요청을 보내고, 테스트한 곳의 주소(예: http://localhost:3000)가 Referer로 전달될 수 있습니다. 내부 주소를 내보내면 안 될 때는 “LOCAL 방식으로 확인해 줘”라고 요청하세요. 어디에도 연결하지 않습니다.",
        "권한이 있는 로컬, 개발, 스테이징 환경에서만 테스트하세요. 운영 서버나 다른 사람의 서비스에는 쓰지 않습니다.",
      ],
      license: "두 파일은 MIT 라이선스입니다.",
      github: "GitHub에서 보기",
    },
  },
  en: {
    seoTitle: "XSS Check Skill and Plugin for Claude Code and Codex",
    seoDescription:
      "A free, open-source skill that checks your code for XSS with Claude Code, Codex, Cursor, and other AI coding tools. Install the plugin with one command and get a test code and a fix for each finding.",
    title: "XSS check skill",
    summary:
      "It finds XSS in your code, confirms with harmless test codes in your dev environment whether each one really runs, and reports how to fix it. Install it in an AI coding tool such as Claude Code, Codex, or Cursor.",
    files: {
      title: "Install the files yourself",
      descriptions: {
        skill:
          "The skill that holds the method. This one file is all it needs.",
        agent:
          "A read-only agent for Claude Code. It needs SKILL.md and never edits code.",
      },
      copy: "Copy",
      download: "Download",
      hint: "Without the plugin",
      manual:
        "To skip the plugin, add the two files yourself. For Claude Code, run this in your project folder. To use it in every project, replace .claude with ~/.claude.",
      manualOther:
        "For tools without skill support, keep SKILL.md in your project and ask the tool to “read SKILL.md and follow it”.",
    },
    install: {
      title: "Install",
      toolLabel: "Your tool",
      otherTool: "Other tools",
      lead: "Enter this in Claude Code. It installs the skill and a read-only agent together.",
      after: "If your Claude Code is older than 2.1.275, update it first.",
      commandLabel: "Terminal",
      copy: "Copy",
      web: "In claude.ai and Cowork, go to Customize > Plugins, choose Add > Add marketplace, enter this repository, and install XSS Playground. It installs straight from the repository, on any plan. On a work account, your admin may have restricted this. In claude.ai chat, only the skill works.",
      webLabel: "Repository",
      codex: "For OpenAI Codex, run this in your terminal.",
      codexAfter:
        "Open a new session after installing. In Codex, only the skill works.",
      other:
        "For Cursor and other tools that support Agent Skills, install with the public skills CLI. That CLI sends anonymous install statistics to skills.sh.",
      chatgpt:
        "In ChatGPT, you can add the SKILL.md file on Business, Enterprise, Healthcare, and Edu plans if your admin allows skill uploads.",
      chatgptFile: "Get SKILL.md",
      chatgptLink: "ChatGPT skills help",
    },
    prompts: {
      title: "Ask",
      lead: "Ask the tool you installed it in. Give it your dev server address, as in the second prompt, and it also checks whether the code really runs.",
      label: "Prompt",
      copy: "Copy",
      items: [
        "Check this project for XSS.",
        "Check the comment feature for XSS, and confirm on http://localhost:3000 whether it really runs.",
        "The XSS test code I just entered ran in the comments. Find the cause, fix it, and check again with the same code.",
      ],
    },
    report: {
      title: "The report you get",
      lead: "Each finding comes with these items. This one is a made-up example. The skill edits code only when you ask for a fix.",
      badge: "Example",
      claim:
        "HTML entered by a comment’s author runs in the browser of anyone who views the comment.",
      rows: [
        { term: "Location", code: "src/comments/CommentBody.tsx:18" },
        {
          term: "Path",
          code: "POST /api/comments → DB → dangerouslySetInnerHTML",
        },
        {
          term: "Test code",
          body: "Submit it in the comment field",
          code: '<img src=x onerror="…">',
        },
        {
          term: "Status",
          body: "Executed. The link created by the test code appeared on the page.",
          tone: "danger",
        },
        { term: "Severity", body: "High. Viewing the comment is enough." },
        {
          term: "Minimal fix",
          body: "Render it as text instead of HTML.",
          code: "{comment.text}",
        },
        {
          term: "After the fix",
          body: "Rendered as text. The same test code no longer runs.",
          tone: "ok",
        },
      ],
      defense: "See the defense for this scenario",
    },
    flow: {
      title: "How testing works",
      steps: [
        {
          title: "Check",
          body: "It traces input to the place it is rendered, in front-end and server code, and drops false positives. For an API with no client code, it lists values that can carry HTML as “needs confirmation”.",
        },
        {
          title: "Test code",
          body: "For each finding you get a harmless test code that fits the output context. Put it in your local or dev environment.",
        },
        {
          title: "Confirmation page",
          body: "If the code runs, the XSS Playground confirmation page opens, or a link to it appears.",
        },
        {
          title: "Fix",
          body: "Apply the defense from the scenario link in the report, then try the same code again.",
        },
      ],
      check: "Pick features and check by hand",
      scenarios: "Browse scenarios",
      simulator: "Try it in the simulator first",
    },
    notes: {
      title: "Good to know",
      items: [
        "It covers XSS only. A model reads the code and decides, so it can miss things or be wrong.",
        "In a small trial, the model found every issue without the skill too. What changes is a consistent report and a way to test.",
        "Test codes never read or send cookies, storage, or input. Source code and findings are not sent to XSS Playground either. How your AI tool handles code follows that tool’s own policy.",
        "Opening the confirmation page is a request to xss-playground.com, and the address you tested (for example http://localhost:3000) can be sent in the Referer header. If an internal address must not leave, ask it to “confirm with the LOCAL effect”. That contacts nothing.",
        "Test only in a local, dev, or staging environment you are authorized to test. Never on production or someone else’s service.",
      ],
      license: "Both files are MIT licensed.",
      github: "View on GitHub",
    },
  },
  ja: {
    seoTitle: "Claude Code と Codex 用 XSS チェックスキル・プラグイン",
    seoDescription:
      "Claude Code、Codex、Cursor などの AI コーディングツールで、自分のコードの XSS 脆弱性をチェックする無料のオープンソーススキルです。プラグインはコマンド 1 行で入り、見つけた箇所ごとにテストコードと防ぎ方を示します。",
    title: "XSS チェックスキル",
    summary:
      "自分のコードから XSS を探し、開発環境で本当に実行されるかを無害なテストコードで確かめ、防ぎ方までレポートにまとめます。Claude Code、Codex、Cursor などの AI コーディングツールに入れて使います。",
    files: {
      title: "ファイルを直接入れる",
      descriptions: {
        skill:
          "チェック方法をまとめたスキルです。このファイル 1 つで動きます。",
        agent:
          "Claude Code 用の読み取り専用エージェントです。SKILL.md と一緒に使い、コードは直しません。",
      },
      copy: "コピー",
      download: "ダウンロード",
      hint: "プラグインを使わない場合",
      manual:
        "プラグインを使わない場合は、2 つのファイルを自分で入れます。Claude Code では、プロジェクトのフォルダで次のコマンドを実行します。すべてのプロジェクトで使うには .claude を ~/.claude に変えます。",
      manualOther:
        "スキルに対応していないツールでは、SKILL.md をプロジェクトに置いて「SKILL.md を読んで従って」と頼みます。",
    },
    install: {
      title: "インストール",
      toolLabel: "使うツール",
      otherTool: "ほかのツール",
      lead: "Claude Code で次のコマンドを入力します。スキルと読み取り専用エージェントが一緒に入ります。",
      after: "Claude Code が 2.1.275 より古い場合は、先に更新してください。",
      commandLabel: "ターミナル",
      copy: "コピー",
      web: "claude.ai と Cowork では、カスタマイズ > プラグインで 追加 > マーケットプレイスを追加 を選び、次のリポジトリを入れて XSS Playground をインストールします。リポジトリから直接入り、すべてのプランで使えます。会社のアカウントでは管理者が制限していることがあります。claude.ai のチャットではスキルだけが動きます。",
      webLabel: "リポジトリ",
      codex: "OpenAI Codex では、ターミナルで次のコマンドを実行します。",
      codexAfter:
        "入れたあとは新しいセッションを開いてください。Codex ではスキルだけが動きます。",
      other:
        "Cursor など Agent Skills に対応したツールには、公開ツールの skills CLI で入れます。この CLI は匿名のインストール統計を skills.sh に送ります。",
      chatgpt:
        "ChatGPT では、Business、Enterprise、Healthcare、Edu プランで管理者がスキルのアップロードを許可していれば、SKILL.md を追加できます。",
      chatgptFile: "SKILL.md を入手",
      chatgptLink: "ChatGPT スキルの案内",
    },
    prompts: {
      title: "依頼",
      lead: "入れたツールにこう頼みます。2 つ目のように開発サーバーのアドレスを渡すと、実際に実行されるかも確認します。",
      label: "プロンプト",
      copy: "コピー",
      items: [
        "このプロジェクトの XSS をチェックして。",
        "コメント機能の XSS をチェックして、http://localhost:3000 で実際に実行されるかも確認して。",
        "いま入れた XSS テストコードがコメントで実行された。原因を探して直し、同じコードでもう一度確認して。",
      ],
    },
    report: {
      title: "受け取るレポート",
      lead: "見つけた箇所ごとに次の項目を示します。これは説明用に作った例です。コードを直すのは、修正を頼んだときだけです。",
      badge: "例",
      claim:
        "コメントの投稿者が入れた HTML が、コメントを見るほかのユーザーのブラウザーで実行されます。",
      rows: [
        { term: "場所", code: "src/comments/CommentBody.tsx:18" },
        {
          term: "経路",
          code: "POST /api/comments → DB → dangerouslySetInnerHTML",
        },
        {
          term: "テストコード",
          body: "コメント欄に投稿",
          code: '<img src=x onerror="…">',
        },
        {
          term: "状態",
          body: "実行された。テストコードが作ったリンクが画面に現れました。",
          tone: "danger",
        },
        { term: "深刻度", body: "高。コメントを見るだけで実行されます。" },
        {
          term: "最小の修正",
          body: "HTML ではなく文字として出力します。",
          code: "{comment.text}",
        },
        {
          term: "修正後",
          body: "文字として表示。同じテストコードは実行されません。",
          tone: "ok",
        },
      ],
      defense: "このシナリオの防ぎ方を見る",
    },
    flow: {
      title: "テストの流れ",
      steps: [
        {
          title: "チェック",
          body: "画面とサーバーのコードで、入力が出力される場所までたどり、誤検知を除きます。画面のコードがない API では、HTML を含みうる値を「要確認」に挙げます。",
        },
        {
          title: "テストコード",
          body: "見つけた箇所ごとに、出力位置に合った無害なテストコードを示します。ローカルや開発環境に入れます。",
        },
        {
          title: "確認ページ",
          body: "コードが実行されると XSS Playground の確認ページが開くか、そこへのリンクが表示されます。",
        },
        {
          title: "防ぎ方",
          body: "レポートにあるシナリオのリンクの防ぎ方どおりに直し、同じコードでもう一度確認します。",
        },
      ],
      check: "機能を選んで自分で確認する",
      scenarios: "シナリオを見る",
      simulator: "先にシミュレーターで実行してみる",
    },
    notes: {
      title: "知っておくこと",
      items: [
        "対象は XSS だけです。AI がコードを読んで判断するため、見落としや誤りがありえます。",
        "小さなサンプルで試したときは、スキルなしでも脆弱性をすべて見つけました。変わるのは、形式のそろったレポートとテストの方法です。",
        "テストコードは Cookie、ストレージ、入力内容を読んだり送ったりしません。ソースコードとチェック結果も XSS Playground には送りません。AI ツールでのコードの扱いは、そのツールのポリシーに従います。",
        "確認ページを開くとブラウザーが xss-playground.com にリクエストを送り、テストした場所のアドレス（例: http://localhost:3000）が Referer で伝わることがあります。内部のアドレスを外に出せないときは「LOCAL 方式で確認して」と頼んでください。どこにも接続しません。",
        "権限のあるローカル、開発、ステージング環境でだけテストしてください。本番環境や他人のサービスには使いません。",
      ],
      license: "2 つのファイルは MIT ライセンスです。",
      github: "GitHub で見る",
    },
  },
  zh: {
    seoTitle: "适用于 Claude Code 和 Codex 的 XSS 检查技能与插件",
    seoDescription:
      "免费开源的技能，让 Claude Code、Codex、Cursor 等 AI 编程工具检查你代码中的 XSS 漏洞。插件用一条命令即可安装，并为每处发现给出测试代码和防护方法。",
    title: "XSS 检查技能",
    summary:
      "在你的代码中查找 XSS，在开发环境里用无害的测试代码确认是否真的会执行，并把防护方法一并写进报告。可安装到 Claude Code、Codex、Cursor 等 AI 编程工具中使用。",
    files: {
      title: "手动安装文件",
      descriptions: {
        skill: "写有检查方法的技能。只要这一个文件就能用。",
        agent:
          "用于 Claude Code 的只读代理。需要和 SKILL.md 一起使用，不修改代码。",
      },
      copy: "复制",
      download: "下载",
      hint: "不使用插件时",
      manual:
        "不使用插件时，可以自己放入两个文件。使用 Claude Code 时，在项目文件夹里运行下面的命令。想在所有项目中使用，把 .claude 换成 ~/.claude。",
      manualOther:
        "对于不支持技能的工具，把 SKILL.md 放在项目里，然后让它“阅读 SKILL.md 并照做”。",
    },
    install: {
      title: "安装",
      toolLabel: "使用的工具",
      otherTool: "其他工具",
      lead: "在 Claude Code 中输入下面的命令，会同时安装技能和只读代理。",
      after: "如果 Claude Code 版本低于 2.1.275，请先更新。",
      commandLabel: "终端",
      copy: "复制",
      web: "在 claude.ai 和 Cowork 中，打开“自定义 > 插件”，选择“添加 > 添加市场”，填入下面的仓库，然后安装 XSS Playground。插件直接从仓库安装，所有套餐都可以使用。公司账号可能受到管理员限制。在 claude.ai 聊天中只有技能可用。",
      webLabel: "仓库",
      codex: "使用 OpenAI Codex 时，在终端运行下面的命令。",
      codexAfter: "安装后请打开新会话。在 Codex 中只有技能可用。",
      other:
        "对于 Cursor 等支持 Agent Skills 的工具，用公开的 skills CLI 安装。该 CLI 会向 skills.sh 发送匿名安装统计。",
      chatgpt:
        "在 ChatGPT 中，Business、Enterprise、Healthcare、Edu 套餐在管理员允许上传技能时可以添加 SKILL.md。",
      chatgptFile: "获取 SKILL.md",
      chatgptLink: "ChatGPT 技能说明",
    },
    prompts: {
      title: "提问",
      lead: "在已安装的工具中这样提问。像第二条那样给出开发服务器地址，它还会确认代码是否真的会执行。",
      label: "提示词",
      copy: "复制",
      items: [
        "检查这个项目的 XSS。",
        "检查评论功能的 XSS，并在 http://localhost:3000 上确认是否真的会执行。",
        "我刚输入的 XSS 测试代码在评论中运行了。请找出原因并修复，再用相同的代码确认。",
      ],
    },
    report: {
      title: "你会得到的报告",
      lead: "每处发现都会给出以下各项。这是为说明而编写的示例。只有在你要求修复时才会修改代码。",
      badge: "示例",
      claim: "评论作者输入的 HTML 会在查看该评论的其他用户的浏览器中执行。",
      rows: [
        { term: "位置", code: "src/comments/CommentBody.tsx:18" },
        {
          term: "路径",
          code: "POST /api/comments → DB → dangerouslySetInnerHTML",
        },
        {
          term: "测试代码",
          body: "提交到评论输入框",
          code: '<img src=x onerror="…">',
        },
        {
          term: "状态",
          body: "已执行。页面上出现了测试代码创建的链接。",
          tone: "danger",
        },
        { term: "严重程度", body: "高。只要查看评论就会执行。" },
        {
          term: "最小修改",
          body: "以文本而不是 HTML 输出。",
          code: "{comment.text}",
        },
        {
          term: "修改后",
          body: "显示为文本。同一段测试代码不再执行。",
          tone: "ok",
        },
      ],
      defense: "查看此场景的防护方法",
    },
    flow: {
      title: "测试流程",
      steps: [
        {
          title: "检查",
          body: "在前端和服务器代码中追踪输入到输出的位置，并排除误报。对于没有前端代码的 API，会把可能带有 HTML 的值列为“需要确认”。",
        },
        {
          title: "测试代码",
          body: "为每处发现给出与输出位置相符的无害测试代码。把它放进本地或开发环境。",
        },
        {
          title: "确认页面",
          body: "代码执行后会打开 XSS Playground 的确认页面，或者出现通往该页面的链接。",
        },
        {
          title: "防护方法",
          body: "按报告中场景链接里的防护方法修改，再用同一段代码确认一次。",
        },
      ],
      check: "选择功能，自行检查",
      scenarios: "查看场景",
      simulator: "先在模拟器里运行看看",
    },
    notes: {
      title: "需要知道的事",
      items: [
        "只检查 XSS。由 AI 阅读代码并判断，所以可能遗漏或出错。",
        "用小型示例试验时，不用技能也找出了全部漏洞。不同之处在于格式统一的报告和测试方法。",
        "测试代码不会读取或发送 Cookie、存储和输入内容。源代码和检查结果也不会发送给 XSS Playground。AI 工具如何处理代码，以该工具的政策为准。",
        "打开确认页面时，浏览器会向 xss-playground.com 发送请求，被测试位置的地址（例如 http://localhost:3000）可能通过 Referer 传过去。内部地址不能外传时，请让它“用 LOCAL 方式确认”。这种方式不连接任何地方。",
        "只在你有权限的本地、开发或预发布环境中测试。不要用于生产环境或他人的服务。",
      ],
      license: "这两个文件采用 MIT 许可证。",
      github: "在 GitHub 上查看",
    },
  },
};
