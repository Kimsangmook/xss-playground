import type { Locale } from "@/shared/config";
import type { TSharedFileId } from "../model/files";

interface IStep {
  title: string;
  body: string;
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
    manual: string;
    manualOther: string;
  };
  install: {
    title: string;
    lead: string;
    after: string;
    copy: string;
    webTitle: string;
    web: string;
    webLabel: string;
    codex: string;
    chatgpt: string;
    chatgptLink: string;
    otherTitle: string;
    other: string;
    commandLabel: string;
  };
  prompts: { title: string; label: string; copy: string; items: string[] };
  flow: {
    title: string;
    steps: IStep[];
    scenarios: string;
    simulator: string;
  };
  notes: { title: string; items: string[]; license: string; github: string };
}

export const I18N: Record<Locale, ISkillsI18n> = {
  ko: {
    seoTitle: "Claude Code와 Codex용 XSS 점검 스킬",
    seoDescription:
      "Claude Code, Codex, Cursor 같은 AI 코딩 도구로 내 코드의 XSS 취약점을 점검하는 무료 오픈소스 스킬입니다. 플러그인 명령 한 줄로 설치하고, 찾은 곳마다 테스트 코드와 막는 법을 받습니다.",
    title: "XSS 점검 스킬",
    summary:
      "AI 코딩 도구가 내 코드에서 XSS를 찾고, 찾은 곳마다 넣어 볼 테스트 코드와 막는 법을 알려 줍니다. Claude Code에서는 명령 한 줄로 설치합니다.",
    files: {
      title: "파일로 직접 설치",
      descriptions: {
        skill: "점검 방법이 담긴 스킬입니다. 이 파일 하나로 동작합니다.",
        agent:
          "Claude Code용 읽기 전용 에이전트입니다. SKILL.md와 함께 쓰고, 코드는 고치지 않습니다.",
      },
      copy: "복사",
      download: "다운로드",
      manual:
        "플러그인을 쓰지 않으려면 파일 두 개를 직접 넣습니다. Claude Code는 프로젝트 폴더에서 아래 명령을 실행합니다. 모든 프로젝트에서 쓰려면 .claude를 ~/.claude로 바꾸세요.",
      manualOther:
        "스킬을 지원하지 않는 도구에서는 SKILL.md를 프로젝트에 두고 “SKILL.md 읽고 따라 줘”라고 요청하세요.",
    },
    install: {
      title: "설치",
      lead: "스킬과 읽기 전용 에이전트를 플러그인 하나로 설치합니다. Claude Code에서 아래 명령을 입력하세요.",
      after:
        "설치한 뒤 “XSS 점검해 줘”라고 요청하거나 /xss-playground:xss-check를 입력합니다. Claude Code 2.1.275보다 낮은 버전은 먼저 업데이트하세요.",
      commandLabel: "터미널",
      copy: "복사",
      webTitle: "claude.ai와 Cowork",
      web: "사용자 지정 > 플러그인의 마켓플레이스 추가에 아래 저장소 이름을 넣고 XSS Playground를 추가합니다. claude.ai 채팅에서는 스킬만 동작합니다.",
      webLabel: "저장소",
      codex:
        "터미널에서 아래 명령으로 같은 플러그인을 설치하고, 새 세션에서 “XSS 점검해 줘”라고 요청합니다. Codex에서는 스킬만 동작합니다.",
      chatgpt:
        "ChatGPT는 스킬 업로드가 열린 계정에서 아래 SKILL.md를 받아 추가할 수 있습니다.",
      chatgptLink: "ChatGPT 스킬 안내",
      otherTitle: "Cursor와 다른 도구",
      other:
        "Agent Skills를 지원하는 도구에는 공개 도구인 skills CLI로 스킬을 넣을 수 있습니다. 이 도구는 익명 설치 통계를 skills.sh로 보냅니다.",
    },
    prompts: {
      title: "요청 예시",
      label: "프롬프트",
      copy: "복사",
      items: [
        "이 프로젝트 XSS 점검해 줘.",
        "댓글 기능 XSS 점검하고, http://localhost:3000 에서 실제로 실행되는지도 확인해 줘.",
      ],
    },
    flow: {
      title: "테스트 흐름",
      steps: [
        {
          title: "점검",
          body: "입력이 화면에 출력되는 곳까지 코드를 따라가고 오탐을 거릅니다.",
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
    seoTitle: "XSS Check Skill for Claude Code and Codex",
    seoDescription:
      "A free, open-source skill that checks your code for XSS with Claude Code, Codex, Cursor, and other AI coding tools. Install the plugin with one command and get a test code and a fix for each finding.",
    title: "XSS check skill",
    summary:
      "Your AI coding tool finds XSS in your code and gives a test code and a fix for each finding. In Claude Code, it installs with one command.",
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
      manual:
        "To skip the plugin, add the two files yourself. For Claude Code, run this in your project folder. To use it in every project, replace .claude with ~/.claude.",
      manualOther:
        "For tools without skill support, keep SKILL.md in your project and ask the tool to “read SKILL.md and follow it”.",
    },
    install: {
      title: "Install",
      lead: "One plugin installs the skill and the read-only agent. Enter this in Claude Code.",
      after:
        "Then ask “Check this project for XSS”, or enter /xss-playground:xss-check. If your Claude Code is older than 2.1.275, update it first.",
      commandLabel: "Terminal",
      copy: "Copy",
      webTitle: "claude.ai and Cowork",
      web: "Under Customize > Plugins, choose Add marketplace, enter this repository, and add XSS Playground. In claude.ai chat, only the skill works.",
      webLabel: "Repository",
      codex:
        "Run this in your terminal to install the same plugin, then ask “Check this project for XSS” in a new session. In Codex, only the skill works.",
      chatgpt:
        "In ChatGPT, accounts with skill upload can add the SKILL.md file below.",
      chatgptLink: "ChatGPT skills help",
      otherTitle: "Cursor and other tools",
      other:
        "For tools that support Agent Skills, the public skills CLI can install the skill. That CLI sends anonymous install statistics to skills.sh.",
    },
    prompts: {
      title: "Example prompts",
      label: "Prompt",
      copy: "Copy",
      items: [
        "Check this project for XSS.",
        "Check the comment feature for XSS, and confirm on http://localhost:3000 whether it really runs.",
      ],
    },
    flow: {
      title: "How testing works",
      steps: [
        {
          title: "Check",
          body: "It traces input to the place it is rendered and drops false positives.",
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
    seoTitle: "Claude Code と Codex 用 XSS チェックスキル",
    seoDescription:
      "Claude Code、Codex、Cursor などの AI コーディングツールで、自分のコードの XSS 脆弱性をチェックする無料のオープンソーススキルです。プラグインはコマンド 1 行で入り、見つけた箇所ごとにテストコードと防ぎ方を示します。",
    title: "XSS チェックスキル",
    summary:
      "AI コーディングツールが XSS を探し、箇所ごとにテストコードと防ぎ方を示します。Claude Code ではコマンド 1 行で入ります。",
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
      manual:
        "プラグインを使わない場合は、2 つのファイルを自分で入れます。Claude Code では、プロジェクトのフォルダで次のコマンドを実行します。すべてのプロジェクトで使うには .claude を ~/.claude に変えます。",
      manualOther:
        "スキルに対応していないツールでは、SKILL.md をプロジェクトに置いて「SKILL.md を読んで従って」と頼みます。",
    },
    install: {
      title: "インストール",
      lead: "スキルと読み取り専用エージェントを 1 つのプラグインで入れます。Claude Code で次のコマンドを入力します。",
      after:
        "入れたあとは「XSS をチェックして」と頼むか、/xss-playground:xss-check を入力します。Claude Code が 2.1.275 より古い場合は、先に更新してください。",
      commandLabel: "ターミナル",
      copy: "コピー",
      webTitle: "claude.ai と Cowork",
      web: "カスタマイズ > プラグインのマーケットプレイス追加に次のリポジトリ名を入れ、XSS Playground を追加します。claude.ai のチャットではスキルだけが動きます。",
      webLabel: "リポジトリ",
      codex:
        "ターミナルで次のコマンドを実行して同じプラグインを入れ、新しいセッションで「XSS をチェックして」と頼みます。Codex ではスキルだけが動きます。",
      chatgpt:
        "ChatGPT では、スキルのアップロードが使えるアカウントなら、下の SKILL.md を追加できます。",
      chatgptLink: "ChatGPT スキルの案内",
      otherTitle: "Cursor などのツール",
      other:
        "Agent Skills に対応したツールには、公開ツールの skills CLI でスキルを入れられます。この CLI は匿名のインストール統計を skills.sh に送ります。",
    },
    prompts: {
      title: "依頼の例",
      label: "プロンプト",
      copy: "コピー",
      items: [
        "このプロジェクトの XSS をチェックして。",
        "コメント機能の XSS をチェックして、http://localhost:3000 で実際に実行されるかも確認して。",
      ],
    },
    flow: {
      title: "テストの流れ",
      steps: [
        {
          title: "チェック",
          body: "入力が画面に出力される場所までコードをたどり、誤検知を除きます。",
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
    seoTitle: "适用于 Claude Code 和 Codex 的 XSS 检查技能",
    seoDescription:
      "免费开源的技能，让 Claude Code、Codex、Cursor 等 AI 编程工具检查你代码中的 XSS 漏洞。插件用一条命令即可安装，并为每处发现给出测试代码和防护方法。",
    title: "XSS 检查技能",
    summary:
      "AI 编程工具查找代码里的 XSS，并为每处发现给出测试代码和防护方法。在 Claude Code 中用一条命令即可安装。",
    files: {
      title: "手动安装文件",
      descriptions: {
        skill: "写有检查方法的技能。只要这一个文件就能用。",
        agent:
          "用于 Claude Code 的只读代理。需要和 SKILL.md 一起使用，不修改代码。",
      },
      copy: "复制",
      download: "下载",
      manual:
        "不使用插件时，可以自己放入两个文件。使用 Claude Code 时，在项目文件夹里运行下面的命令。想在所有项目中使用，把 .claude 换成 ~/.claude。",
      manualOther:
        "对于不支持技能的工具，把 SKILL.md 放在项目里，然后让它“阅读 SKILL.md 并照做”。",
    },
    install: {
      title: "安装",
      lead: "一个插件即可安装技能和只读代理。在 Claude Code 中输入下面的命令。",
      after:
        "安装后，让它“检查这个项目的 XSS”，或输入 /xss-playground:xss-check。如果 Claude Code 版本低于 2.1.275，请先更新。",
      commandLabel: "终端",
      copy: "复制",
      webTitle: "claude.ai 和 Cowork",
      web: "在“自定义 > 插件”中选择添加市场，填入下面的仓库名，然后添加 XSS Playground。在 claude.ai 聊天中只有技能可用。",
      webLabel: "仓库",
      codex:
        "在终端运行下面的命令安装同一个插件，然后在新会话中让它“检查这个项目的 XSS”。在 Codex 中只有技能可用。",
      chatgpt: "在 ChatGPT 中，可以上传技能的账号能够添加下面的 SKILL.md。",
      chatgptLink: "ChatGPT 技能说明",
      otherTitle: "Cursor 和其他工具",
      other:
        "对于支持 Agent Skills 的工具，可以用公开的 skills CLI 安装技能。该 CLI 会向 skills.sh 发送匿名安装统计。",
    },
    prompts: {
      title: "提问示例",
      label: "提示词",
      copy: "复制",
      items: [
        "检查这个项目的 XSS。",
        "检查评论功能的 XSS，并在 http://localhost:3000 上确认是否真的会执行。",
      ],
    },
    flow: {
      title: "测试流程",
      steps: [
        {
          title: "检查",
          body: "沿着代码追踪输入到页面输出的位置，并排除误报。",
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
