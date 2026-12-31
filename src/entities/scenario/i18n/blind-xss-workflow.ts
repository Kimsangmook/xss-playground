import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "console marker",
    value: "<img src=x onerror=\"console.info('xss-playground')\">",
  },
  {
    label: "page marker",
    value:
      "<img src=x onerror=\"this.replaceWith('XSS Playground: script ran here')\">",
  },
];

const ko: IScenarioPageI18n = {
  title: "나중에 실행되는 Blind XSS",
  summary:
    "입력이 바로 실행되지 않더라도 관리자 콘솔, 알림, 로그 뷰어, CRM처럼 나중에 열리는 화면에서 실행되는지 추적합니다.",
  checks: [
    "사용자 화면뿐 아니라 관리자, 메일, 로그 화면에도 같은 출력 정책을 쓰는지 확인",
    "확인용 코드가 민감 정보 없이 실행 시점과 위치만 기록하는지 확인",
    "나중에 열리는 화면까지 저장형 XSS 테스트에 포함하는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "콘솔에 표시",
      note: "관리자 화면처럼 나중에 열리는 곳에서 콘솔에 표시가 남는지 확인합니다.",
    },
    {
      ...payloads[1],
      label: "화면에 표시",
      note: "콘솔을 열 수 없는 화면이라면, 깨진 이미지가 안내 문구로 바뀌는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    "Blind XSS는 입력한 사람의 화면에서는 아무 일도 일어나지 않지만, 어드민 도구나 알림, 메일, 로그 화면에서 나중에 실행되는 저장형 XSS입니다.",
    "실행 알림을 받을 콜백 엔드포인트는 반드시 직접 관리하는 것을 쓰세요. 쿠키나 토큰 같은 민감 정보는 보내지 말고 실행 위치와 시점만 기록하세요.",
  ],
  defense: [
    "사용자에게 보이는 화면만 방어해서는 부족합니다. 어드민 콘솔, 에러 리포트, CRM, 이메일 템플릿에도 같은 출력 정책을 적용하세요.",
    "관리자 도구는 일반 화면보다 권한이 크므로 CSP를 더 엄격하게 설정하세요. 문의 내용, 로그, User-Agent 같은 값은 HTML이 아닌 텍스트로 표시합니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Blind XSS workflow",
  summary:
    "Track payloads that do not run immediately but execute later in admin consoles, notifications, log viewers, or CRMs.",
  checks: [
    "Use the same output encoding on admin, email, and log views as on user-facing pages",
    "Keep secrets out of callbacks; record only when and where the code ran",
    "Include views that render the input later in your stored XSS tests",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "Open the views that render this input later, such as an admin page, and look for the marker in the console.",
    },
    {
      ...payloads[1],
      note: "If you cannot open the console there, check whether the broken image is replaced with the marker text.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    "Blind XSS may do nothing on the submitter's screen, then run later inside admin tools, notifications, email, or log views.",
    "Only use callback endpoints you control, and never send cookies or tokens. Record where and when the code ran instead.",
  ],
  defense: [
    "Sanitizing user-facing pages isn’t enough. Admin consoles, error reports, CRMs, and email templates need the same output encoding.",
    "Admin tools hold more privilege than user-facing pages, so give them a stricter CSP. Show values such as inquiries, logs, and the User-Agent as text, not HTML.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "後から実行される Blind XSS",
  summary:
    "入力した直後に実行されなくても、管理コンソール、通知、ログビューア、CRM など後から開く画面で実行されるか追跡します。",
  checks: [
    "ユーザー画面だけでなく、管理者、メール、ログの画面にも同じ出力ポリシーを使うか確認",
    "確認用コードが機密情報を含まず、実行時刻と場所だけを残すか確認",
    "後から開く画面も蓄積型 XSS のテストに含めているか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "コンソールにマーカー",
      note: "管理画面など、後から入力を表示する画面を開き、コンソールにマーカーが出力されるか確認します。",
    },
    {
      ...payloads[1],
      label: "画面にマーカー",
      note: "コンソールを開けない画面では、壊れた画像がマーカーの文言に置き換わるか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    "Blind XSS は、入力した人の画面では何も起きず、管理ツール、通知、メール、ログの画面で後から実行される蓄積型 XSS です。",
    "実行通知を受け取るコールバック先には、必ず自分が管理するエンドポイントを使ってください。Cookie やトークンなどの機密情報は送らず、実行場所と時刻だけを記録します。",
  ],
  defense: [
    "ユーザー向けの画面だけを対策しても不十分です。管理コンソール、エラーレポート、CRM、メールテンプレートにも同じ出力ポリシーを適用してください。",
    "管理ツールは一般の画面より権限が大きいため、CSP をより厳しく設定してください。問い合わせ内容、ログ、User-Agent などの値は HTML ではなくテキストとして表示します。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "延迟触发的 Blind XSS",
  summary:
    "输入即使没有立即执行，也要追踪它会不会在管理后台、通知、日志查看器、CRM 这类之后才打开的页面里执行。",
  checks: [
    "确认管理员、邮件、日志页面与用户页面使用同一输出策略",
    "确认测试代码不含敏感信息，只留下运行时间和位置",
    "确认存储型 XSS 测试也覆盖了之后才打开的页面",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "控制台标记",
      note: "打开之后才会展示该输入的页面（例如管理后台），查看控制台中是否出现标记。",
    },
    {
      ...payloads[1],
      label: "页面标记",
      note: "如果打不开控制台，就看裂图是否被替换成了标记文字。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    "Blind XSS 是一种存储型 XSS：提交者自己的页面上毫无反应，之后却会在管理工具、通知、邮件或日志页面里执行。",
    "接收执行通知的回调地址必须是你自己掌控的。不要发送 Cookie、token 等敏感信息，只记录执行位置和时间。",
  ],
  defense: [
    "只防住用户侧页面是不够的。管理后台、错误报告、CRM、邮件模板也要使用相同的输出策略。",
    "管理工具的权限比普通页面高，CSP 应该配置得更严格。工单内容、日志、User-Agent 等值要按文本输出，而不是 HTML。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
