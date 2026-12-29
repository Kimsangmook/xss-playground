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
  privacy: string;
}

export const I18N: Record<Locale, IRedirectedI18n> = {
  ko: {
    seoTitle: "테스트 코드 실행 확인",
    seoDescription:
      "XSS Playground의 테스트 코드가 실행되면 도착하는 안전한 확인 화면입니다. 어떤 시나리오가 어디서 실행됐는지 보여 줍니다.",
    title: "테스트 코드가 실행됐습니다",
    summary:
      "이 화면이 보인다면 넣은 코드가 글자가 아니라 코드로 처리된 것입니다. 같은 자리에 다른 코드를 넣어도 실행될 수 있습니다.",
    emptyTitle: "확인할 테스트가 없습니다",
    emptySummary:
      "이곳은 테스트 코드가 실행되면 도착하는 화면입니다. 시나리오를 골라 테스트 코드를 복사해 보세요.",
    scenario: "시나리오",
    place: "실행된 곳",
    placeOpaque: "내 컴퓨터의 파일 또는 격리된 iframe",
    placeUnknown: "알 수 없음",
    placeVerified: "브라우저가 알려 준 이전 주소와 일치합니다.",
    placeUnverified:
      "코드가 알려 준 주소이며, 브라우저 정보로는 확인하지 못했습니다.",
    result: "결과",
    results: {
      arrived: {
        name: "이동함",
        body: "코드가 실행되어 이 화면까지 왔습니다.",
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
    arrivedAt: "도착한 시각",
    inFrame:
      "iframe 안에서 열렸습니다. 바깥 페이지는 이동하지 않았으니 sandbox가 최상위 이동을 막았는지 확인하세요.",
    nextHeading: "이제 할 일",
    nextSteps: [
      "코드를 넣은 자리를 찾아 입력값이 어떻게 출력되는지 확인합니다.",
      "HTML, 속성, 스크립트, 주소처럼 자리에 맞는 이스케이프나 허용 목록을 적용합니다.",
      "같은 코드를 다시 넣어 이 화면이 더 이상 나오지 않는지 확인합니다.",
    ],
    backScenario: "시나리오와 방어 방법 보기",
    backHome: "시나리오 고르기",
    privacy:
      "실행된 곳은 주소의 # 뒤에서 읽어 이 브라우저에만 보여 줍니다. 이 화면에서는 방문 분석과 광고를 쓰지 않습니다. 이동할 때 브라우저가 이전 페이지 주소(Referer)를 보낼 수 있으며, 원하지 않으면 테스트할 페이지에 Referrer-Policy: no-referrer를 설정하세요.",
  },
  en: {
    seoTitle: "Test code confirmation",
    seoDescription:
      "The safe page you reach when XSS Playground test code runs. It shows which scenario ran and where.",
    title: "Your test code ran",
    summary:
      "If you see this page, the input was treated as code, not text. Other code placed there could run too.",
    emptyTitle: "No test to confirm",
    emptySummary:
      "You reach this page when test code runs. Choose a scenario and copy its test code to begin.",
    scenario: "Scenario",
    place: "Where it ran",
    placeOpaque: "A local file or an isolated iframe",
    placeUnknown: "Unknown",
    placeVerified: "It matches the previous address reported by the browser.",
    placeUnverified:
      "The code reported this address. The browser could not confirm it.",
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
      "Find where you placed the code and see how the input is output.",
      "Apply escaping or an allowlist that fits that position: HTML, attribute, script, or URL.",
      "Insert the same code again and confirm that this page no longer appears.",
    ],
    backScenario: "See the scenario and defenses",
    backHome: "Choose a scenario",
    privacy:
      "The location is read from the part of the URL after # and shown only in this browser. This page uses no analytics or ads. Your browser may send the previous page’s address (Referer) when it navigates here. To prevent that, set Referrer-Policy: no-referrer on the page you test.",
  },
  ja: {
    seoTitle: "テストコードの実行確認",
    seoDescription:
      "XSS Playground のテストコードが実行されると到着する安全な確認ページです。どのシナリオがどこで実行されたかを表示します。",
    title: "テストコードが実行されました",
    summary:
      "このページが見えているなら、入力は文字ではなくコードとして処理されています。同じ場所に別のコードを入れても実行される可能性があります。",
    emptyTitle: "確認するテストがありません",
    emptySummary:
      "ここはテストコードが実行されると到着するページです。シナリオを選び、テストコードをコピーしてください。",
    scenario: "シナリオ",
    place: "実行された場所",
    placeOpaque: "手元のファイル、または隔離された iframe",
    placeUnknown: "不明",
    placeVerified: "ブラウザーが伝えた直前のアドレスと一致しています。",
    placeUnverified:
      "コードが伝えたアドレスです。ブラウザーの情報では確認できませんでした。",
    result: "結果",
    results: {
      arrived: {
        name: "移動した",
        body: "コードが実行され、このページに到着しました。",
      },
      worked: {
        name: "動作した",
        body: "コードが試した動作を、ブラウザーもページも止めませんでした。",
      },
      blocked: {
        name: "ブロックされた",
        body: "コードは実行されましたが、試した動作は止められました。",
      },
    },
    arrivedAt: "到着時刻",
    inFrame:
      "iframe の中で開かれました。外側のページは移動していないため、sandbox が最上位の移動を止めたか確認してください。",
    nextHeading: "次にすること",
    nextSteps: [
      "コードを入れた場所を探し、入力がどう出力されているかを確認します。",
      "HTML、属性、スクリプト、URL など、場所に合ったエスケープや許可リストを適用します。",
      "同じコードをもう一度入れ、このページが表示されなくなったことを確認します。",
    ],
    backScenario: "シナリオと防御方法を見る",
    backHome: "シナリオを選ぶ",
    privacy:
      "実行された場所は URL の # より後ろから読み取り、このブラウザーにだけ表示します。このページではアクセス解析も広告も使いません。移動するときにブラウザーが直前のページのアドレス（Referer）を送ることがあります。送りたくない場合は、テストするページに Referrer-Policy: no-referrer を設定してください。",
  },
  zh: {
    seoTitle: "测试代码运行确认",
    seoDescription:
      "XSS Playground 测试代码运行后到达的安全确认页面，显示哪个场景在哪里运行。",
    title: "测试代码已运行",
    summary:
      "看到此页面，说明输入被当作代码而不是文字处理。在同一位置放入其他代码也可能会运行。",
    emptyTitle: "没有可确认的测试",
    emptySummary: "测试代码运行后会到达此页面。请选择一个场景并复制测试代码。",
    scenario: "场景",
    place: "运行位置",
    placeOpaque: "本地文件或隔离的 iframe",
    placeUnknown: "未知",
    placeVerified: "与浏览器提供的上一个地址一致。",
    placeUnverified: "该地址由代码提供，无法通过浏览器信息确认。",
    result: "结果",
    results: {
      arrived: { name: "已跳转", body: "代码已运行，并把您带到了此页面。" },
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
      "此页面在 iframe 中打开。外层页面没有跳转，请确认是否由 sandbox 阻止了顶层跳转。",
    nextHeading: "接下来",
    nextSteps: [
      "找到放入代码的位置，查看输入是如何输出的。",
      "根据位置（HTML、属性、脚本或 URL）使用合适的转义或允许列表。",
      "再次放入相同代码，确认不再出现此页面。",
    ],
    backScenario: "查看场景与防护方法",
    backHome: "选择场景",
    privacy:
      "运行位置取自网址中 # 之后的部分，只在此浏览器中显示。此页面不使用访问分析和广告。跳转时浏览器可能会发送上一页的地址（Referer）。如不希望发送，请在被测页面设置 Referrer-Policy: no-referrer。",
  },
};
