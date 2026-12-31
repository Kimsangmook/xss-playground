import type { TArrivalResult } from "@/entities/scenario";
import type { Locale } from "@/shared/config";

export interface IRedirectedI18n {
  seoTitle: string;
  seoDescription: string;
  /** 시나리오를 알 수 있을 때 */
  title: string;
  summary: string;
  /** 직접 들어왔거나 모르는 시나리오일 때 */
  emptyTitle: string;
  emptySummary: string;
  scenario: string;
  place: string;
  placeOpaque: string;
  placeUnknown: string;
  placeVerified: string;
  placeUnverified: string;
  result: string;
  results: Record<TArrivalResult | "arrived", { name: string; body: string }>;
  arrivedAt: string;
  inFrame: string;
  nextHeading: string;
  nextSteps: string[];
  backScenario: string;
  backHome: string;
  askAi: string;
  privacy: string;
}

export const I18N: Record<Locale, IRedirectedI18n> = {
  ko: {
    seoTitle: "테스트 코드 실행 확인",
    seoDescription:
      "XSS Playground의 테스트 코드가 실행되면 도착하는 안전한 확인 페이지입니다. 어떤 시나리오가 어디서 실행됐는지 보여 줍니다.",
    title: "테스트 코드가 실행됐습니다",
    summary:
      "이 페이지가 보인다면 입력한 값이 텍스트가 아니라 코드로 처리된 것입니다. 같은 위치에 다른 코드를 넣어도 실행될 수 있습니다.",
    emptyTitle: "확인할 테스트가 없습니다",
    emptySummary:
      "테스트 코드가 실행되면 도착하는 페이지입니다. 시나리오를 골라 테스트 코드를 복사해 보세요.",
    scenario: "시나리오",
    place: "실행된 위치",
    placeOpaque: "로컬 파일 또는 격리된 iframe",
    placeUnknown: "알 수 없음",
    placeVerified: "브라우저가 알려 준 이전 페이지 URL과 일치합니다.",
    placeUnverified:
      "코드가 전달한 URL이며, 브라우저 정보로는 검증하지 못했습니다.",
    result: "결과",
    results: {
      arrived: {
        name: "이동함",
        body: "코드가 실행되어 이 페이지까지 왔습니다.",
      },
      worked: {
        name: "동작함",
        body: "코드가 시도한 동작을 브라우저와 페이지가 막지 않았습니다.",
      },
      blocked: {
        name: "차단됨",
        body: "코드는 실행됐지만 시도한 동작은 막혔습니다.",
      },
    },
    arrivedAt: "도착 시각",
    inFrame:
      "iframe 안에서 열렸습니다. 바깥 페이지는 이동하지 않았으니 sandbox가 최상위 이동을 막았는지 확인하세요.",
    nextHeading: "다음 단계",
    nextSteps: [
      "코드를 넣은 위치를 찾아 입력값이 어떻게 출력되는지 확인합니다.",
      "HTML, 속성, 스크립트, URL처럼 출력 위치에 맞는 이스케이프나 허용 목록을 적용합니다.",
      "같은 코드를 다시 넣어 이 페이지가 더 이상 나오지 않는지 확인합니다.",
    ],
    backScenario: "시나리오와 방어 방법 보기",
    backHome: "시나리오 고르기",
    askAi: "AI 도구로 원인 코드 찾기",
    privacy:
      "실행된 위치는 URL의 # 뒤에서 읽어 이 브라우저에만 표시합니다. 이 페이지에서는 방문 분석과 광고를 사용하지 않습니다. 일반 링크처럼 브라우저가 이전 페이지 URL을 보낼 수 있습니다.",
  },
  en: {
    seoTitle: "Test code confirmation",
    seoDescription:
      "The safe page you reach when XSS Playground test code runs. It shows which scenario ran and where.",
    title: "Your test code ran",
    summary:
      "If you’re seeing this page, your input was executed as code instead of being rendered as text. Any other code injected there could run too.",
    emptyTitle: "No test to confirm",
    emptySummary:
      "You reach this page when test code runs. Choose a scenario and copy its test code to begin.",
    scenario: "Scenario",
    place: "Where it ran",
    placeOpaque: "A local file or an isolated iframe",
    placeUnknown: "Unknown",
    placeVerified: "Matches the previous URL reported by the browser.",
    placeUnverified:
      "The code reported this URL. The browser couldn’t confirm it.",
    result: "Result",
    results: {
      arrived: {
        name: "Navigated",
        body: "The code ran and brought you to this page.",
      },
      worked: {
        name: "Worked",
        body: "Neither the browser nor the page blocked what the code tried to do.",
      },
      blocked: {
        name: "Blocked",
        body: "The code ran, but what it tried to do was blocked.",
      },
    },
    arrivedAt: "Arrived at",
    inFrame:
      "This page opened inside an iframe. The outer page did not navigate, so check whether sandbox blocked top-level navigation.",
    nextHeading: "What to do next",
    nextSteps: [
      "Find where you injected the code and check how the input is rendered.",
      "Apply the escaping or allowlist that fits that context: HTML, attribute, script, or URL.",
      "Inject the same code again and confirm this page no longer appears.",
    ],
    backScenario: "See the scenario and defenses",
    backHome: "Choose a scenario",
    askAi: "Find the vulnerable code with an AI tool",
    privacy:
      "The location is read from the part of the URL after # and shown only in this browser. This page uses no analytics or ads. As with any link, your browser may send the previous page’s URL.",
  },
  ja: {
    seoTitle: "テストコードの実行確認",
    seoDescription:
      "XSS Playground のテストコードが実行されると遷移する安全な確認ページです。どのシナリオがどこで実行されたかを表示します。",
    title: "テストコードが実行されました",
    summary:
      "このページが表示されているなら、入力は文字列ではなくコードとして処理されています。同じ箇所に別のコードを入れても実行される可能性があります。",
    emptyTitle: "確認するテストがありません",
    emptySummary:
      "ここはテストコードが実行されると遷移するページです。シナリオを選び、テストコードをコピーしてください。",
    scenario: "シナリオ",
    place: "実行された場所",
    placeOpaque: "ローカルファイル、または隔離された iframe",
    placeUnknown: "不明",
    placeVerified: "ブラウザが送信した直前のページの URL と一致しています。",
    placeUnverified:
      "コードが渡した URL です。ブラウザの情報では確認できませんでした。",
    result: "結果",
    results: {
      arrived: {
        name: "遷移した",
        body: "コードが実行され、このページに遷移しました。",
      },
      worked: {
        name: "動作した",
        body: "コードが試みた動作を、ブラウザもページもブロックしませんでした。",
      },
      blocked: {
        name: "ブロックされた",
        body: "コードは実行されましたが、試みた動作はブロックされました。",
      },
    },
    arrivedAt: "到着時刻",
    inFrame:
      "iframe の中で開かれました。外側のページは遷移していないため、sandbox がトップレベルの遷移をブロックしたか確認してください。",
    nextHeading: "次にやること",
    nextSteps: [
      "コードを入れた箇所を探し、入力がどう出力されているかを確認します。",
      "HTML、属性、スクリプト、URL など、出力箇所に合ったエスケープや許可リストを適用します。",
      "同じコードをもう一度入れ、このページが表示されなくなったことを確認します。",
    ],
    backScenario: "シナリオと対策を見る",
    backHome: "シナリオを選ぶ",
    askAi: "AI ツールで原因のコードを探す",
    privacy:
      "実行された場所は URL の # 以降から読み取り、このブラウザにだけ表示します。このページではアクセス解析も広告も使いません。通常のリンクと同じく、ブラウザが直前のページの URL を送ることがあります。",
  },
  zh: {
    seoTitle: "测试代码运行确认",
    seoDescription:
      "XSS Playground 测试代码运行后到达的安全确认页面，显示哪个场景在哪里运行。",
    title: "测试代码已运行",
    summary:
      "看到这个页面，说明输入被当成代码执行了，而不是作为文本显示。在同一位置放入其他代码同样可能运行。",
    emptyTitle: "没有可确认的测试",
    emptySummary: "测试代码运行后会到达此页面。请选择一个场景并复制测试代码。",
    scenario: "场景",
    place: "运行位置",
    placeOpaque: "本地文件或隔离的 iframe",
    placeUnknown: "未知",
    placeVerified: "与浏览器提供的上一页地址一致。",
    placeUnverified: "该地址由代码提供，无法通过浏览器信息确认。",
    result: "结果",
    results: {
      arrived: { name: "已跳转", body: "代码已运行，并把你带到了这个页面。" },
      worked: {
        name: "已生效",
        body: "浏览器和页面都没有阻止代码尝试的操作。",
      },
      blocked: {
        name: "已拦截",
        body: "代码已运行，但它尝试的操作被阻止了。",
      },
    },
    arrivedAt: "到达时间",
    inFrame:
      "此页面在 iframe 中打开。外层页面没有跳转，请确认是否是 sandbox 拦截了顶层导航。",
    nextHeading: "接下来",
    nextSteps: [
      "找到放入代码的位置，查看输入是怎么输出的。",
      "根据输出位置（HTML、属性、脚本或 URL）做相应的转义或白名单校验。",
      "再次放入同一段代码，确认不再出现此页面。",
    ],
    backScenario: "查看场景与防御方法",
    backHome: "选择场景",
    askAi: "用 AI 工具定位问题代码",
    privacy:
      "运行位置取自 URL 中 # 之后的部分，只在此浏览器中显示。此页面不使用访问统计和广告。与普通链接一样，浏览器可能会发送上一页的地址。",
  },
};
