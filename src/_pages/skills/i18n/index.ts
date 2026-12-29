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
  };
  install: {
    title: string;
    lead: string;
    commandLabel: string;
    copy: string;
    other: string;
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
    seoTitle: "XSS 점검 스킬과 에이전트",
    seoDescription:
      "AI 코딩 도구가 내 코드의 XSS를 점검하고, 찾은 곳마다 XSS Playground 테스트 코드와 막는 법을 알려 주는 스킬과 Claude Code 에이전트입니다. 파일 두 개를 받아 씁니다.",
    title: "XSS 점검 스킬",
    summary:
      "AI 코딩 도구가 내 코드에서 XSS를 찾고, 찾은 곳마다 넣어 볼 테스트 코드와 막는 법을 알려 줍니다. 파일 두 개만 받으면 됩니다.",
    files: {
      title: "파일",
      descriptions: {
        skill: "점검 방법이 담긴 스킬입니다. 이 파일 하나로 동작합니다.",
        agent:
          "Claude Code용 읽기 전용 에이전트입니다. SKILL.md와 함께 쓰고, 코드는 고치지 않습니다.",
      },
      copy: "복사",
      download: "다운로드",
    },
    install: {
      title: "설치",
      lead: "Claude Code는 프로젝트 폴더에서 아래 명령을 실행합니다. 모든 프로젝트에서 쓰려면 .claude를 ~/.claude로 바꾸세요.",
      commandLabel: "터미널",
      copy: "복사",
      other:
        "다른 도구는 SKILL.md를 그 도구의 스킬 폴더에 넣거나, 프로젝트에 두고 “SKILL.md 읽고 따라 줘”라고 요청하세요.",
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
    seoTitle: "XSS Check Skill and Agent",
    seoDescription:
      "A skill and a Claude Code agent that let an AI coding tool check your code for XSS and give an XSS Playground test code and a fix for each finding. Two files to download.",
    title: "XSS check skill",
    summary:
      "Your AI coding tool finds XSS in your code and gives a test code and a fix for each finding. Two files.",
    files: {
      title: "Files",
      descriptions: {
        skill:
          "The skill that holds the method. This one file is all it needs.",
        agent:
          "A read-only agent for Claude Code. It needs SKILL.md and never edits code.",
      },
      copy: "Copy",
      download: "Download",
    },
    install: {
      title: "Install",
      lead: "For Claude Code, run this in your project folder. To use it in every project, replace .claude with ~/.claude.",
      commandLabel: "Terminal",
      copy: "Copy",
      other:
        "For other tools, put SKILL.md in the tool’s skills folder, or keep it in your project and ask the tool to “read SKILL.md and follow it”.",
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
    seoTitle: "XSS チェック用スキルとエージェント",
    seoDescription:
      "AI コーディングツールが自分のコードの XSS をチェックし、見つけた箇所ごとに XSS Playground のテストコードと防ぎ方を示すスキルと Claude Code エージェントです。2 つのファイルを入れて使います。",
    title: "XSS チェックスキル",
    summary:
      "AI コーディングツールが XSS を探し、箇所ごとにテストコードと防ぎ方を示します。ファイルは 2 つです。",
    files: {
      title: "ファイル",
      descriptions: {
        skill:
          "チェック方法をまとめたスキルです。このファイル 1 つで動きます。",
        agent:
          "Claude Code 用の読み取り専用エージェントです。SKILL.md と一緒に使い、コードは直しません。",
      },
      copy: "コピー",
      download: "ダウンロード",
    },
    install: {
      title: "インストール",
      lead: "Claude Code では、プロジェクトのフォルダで次のコマンドを実行します。すべてのプロジェクトで使うには .claude を ~/.claude に変えます。",
      commandLabel: "ターミナル",
      copy: "コピー",
      other:
        "ほかのツールでは、SKILL.md をそのツールのスキルフォルダに入れるか、プロジェクトに置いて「SKILL.md を読んで従って」と頼みます。",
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
    seoTitle: "XSS 检查技能与代理",
    seoDescription:
      "让 AI 编程工具检查你代码中的 XSS，并为每处发现给出 XSS Playground 测试代码和防护方法的技能与 Claude Code 代理。下载两个文件即可使用。",
    title: "XSS 检查技能",
    summary:
      "AI 编程工具查找代码里的 XSS，并为每处发现给出测试代码和防护方法。只需要两个文件。",
    files: {
      title: "文件",
      descriptions: {
        skill: "写有检查方法的技能。只要这一个文件就能用。",
        agent:
          "用于 Claude Code 的只读代理。需要和 SKILL.md 一起使用，不修改代码。",
      },
      copy: "复制",
      download: "下载",
    },
    install: {
      title: "安装",
      lead: "使用 Claude Code 时，在项目文件夹里运行下面的命令。想在所有项目中使用，把 .claude 换成 ~/.claude。",
      commandLabel: "终端",
      copy: "复制",
      other:
        "其他工具可以把 SKILL.md 放进该工具的技能文件夹，或者放在项目里，然后让它“阅读 SKILL.md 并照做”。",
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
