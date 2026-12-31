import { type Locale, SOCIAL } from "@/shared/config";

interface IPrivacyI18n {
  title: string;
  summary: string;
  sections: {
    title: string;
    body: string[];
    links?: { label: string; href: string }[];
  }[];
  updated: string;
}

const PARTNER_SITES = "https://policies.google.com/technologies/partner-sites";
const AD_SETTINGS = "https://myadcenter.google.com/";
const GA_OPT_OUT = "https://tools.google.com/dlpage/gaoptout";
const ISSUES = `${SOCIAL.githubRepo}/issues`;

export const I18N: Record<Locale, IPrivacyI18n> = {
  ko: {
    title: "개인정보 안내",
    summary:
      "XSS Playground가 어떤 정보를 다루고, 어떤 외부 서비스를 쓰는지 알려 드립니다.",
    sections: [
      {
        title: "직접 수집하지 않는 정보",
        body: [
          "회원가입이 없고 이름이나 이메일을 수집하지 않습니다. 시뮬레이터에 적은 코드는 브라우저 안의 격리된 iframe에서만 실행되고, 입력 미리보기에 적은 내용과 함께 서버로 보내지 않습니다.",
          "사이트를 여는 과정에서 호스팅 서비스가 IP 주소, 브라우저 종류, 이전 페이지 URL 같은 접속 기록을 처리할 수 있습니다.",
          "언어를 바꾸면 고른 언어를 기억하려고 브라우저에 쿠키 하나(lang)를 1년 동안 저장합니다. 이 쿠키에는 언어 코드만 들어 있습니다.",
        ],
      },
      {
        title: "테스트 코드와 확인 페이지",
        body: [
          "복사한 테스트 코드는 쿠키, 스토리지 값, 입력값을 읽지 않습니다. 시나리오 이름, 실행된 사이트 주소, 결과만 확인 페이지에 전달합니다.",
          "확인 페이지에서는 방문 분석과 광고를 사용하지 않습니다.",
        ],
      },
      {
        title: "방문 분석",
        body: [
          "어떤 페이지가 많이 쓰이는지 파악하기 위해 Google Analytics를 사용합니다. 어떤 시나리오의 코드나 스킬 파일, 명령, 점검 요청을 복사하거나 다운로드했는지, 어느 링크로 시뮬레이터를 열었는지, 시뮬레이터를 어떤 예시와 설정으로 실행했는지도 기록합니다. 복사한 글과 점검 화면에 표시한 결과, 시뮬레이터에 적은 코드, 실행 결과는 보내지 않습니다. 이 과정에서 쿠키가 저장될 수 있습니다.",
        ],
        links: [{ label: "Google Analytics 사용 거부하기", href: GA_OPT_OUT }],
      },
      {
        title: "광고",
        body: [
          "홈과 시나리오 화면에 Google AdSense 광고가 나올 수 있습니다. Google을 비롯한 외부 업체는 쿠키를 써서 이 사이트나 다른 사이트의 방문 기록을 바탕으로 광고를 보여 줄 수 있습니다.",
          "맞춤 광고는 Google 광고 설정에서 끌 수 있습니다.",
        ],
        links: [
          { label: "Google 광고 설정", href: AD_SETTINGS },
          { label: "Google의 정보 사용 방식", href: PARTNER_SITES },
        ],
      },
      {
        title: "포럼",
        body: [
          "포럼 화면을 열면 브라우저가 GitHub에서 공개 이슈 목록을 불러옵니다. 글은 GitHub에서 작성하며 GitHub의 개인정보 처리 방침을 따릅니다.",
        ],
      },
      {
        title: "문의",
        body: [
          "궁금한 점은 GitHub 이슈로 알려 주세요. 공개되는 곳이니 개인정보는 적지 마세요.",
        ],
        links: [{ label: "GitHub 이슈", href: ISSUES }],
      },
    ],
    updated: "2026년 12월 30일부터 적용합니다.",
  },
  en: {
    title: "Privacy",
    summary:
      "What information XSS Playground handles and which third-party services it uses.",
    sections: [
      {
        title: "Information we do not collect",
        body: [
          "There are no accounts, and we do not ask for your name or email. Code you enter in the simulator runs only inside an isolated iframe in your browser, and neither it nor text in the input previews is sent to our server.",
          "When you open the site, our hosting provider may process access logs such as your IP address, browser type, and the previous page’s URL.",
          "When you switch languages, we store one cookie (lang) in your browser for a year to remember your choice. It holds only the language code.",
        ],
      },
      {
        title: "Test codes and the confirmation page",
        body: [
          "Test codes do not read cookies, stored values, or user input. They pass only the scenario name, the address of the site where they ran, and the result to the confirmation page.",
          "The confirmation page uses no analytics or ads.",
        ],
      },
      {
        title: "Analytics",
        body: [
          "We use Google Analytics to learn which pages people use. We also record which scenario’s code, skill file, command, or check request was copied or downloaded, which link opened the simulator, and which example and settings the simulator was run with. We do not send the copied text, the results you mark on the check page, the code you type in the simulator, or its results. It may store cookies.",
        ],
        links: [{ label: "Opt out of Google Analytics", href: GA_OPT_OUT }],
      },
      {
        title: "Advertising",
        body: [
          "Google AdSense ads may appear on the home and scenario pages. Third-party vendors, including Google, use cookies to serve ads based on your visits to this and other websites.",
          "You can turn off personalized ads in Google’s ad settings.",
        ],
        links: [
          { label: "Google ad settings", href: AD_SETTINGS },
          { label: "How Google uses information", href: PARTNER_SITES },
        ],
      },
      {
        title: "Forum",
        body: [
          "When you open the forum page, your browser loads public issues from GitHub. Posts are written on GitHub and follow GitHub’s privacy policy.",
        ],
      },
      {
        title: "Contact",
        body: [
          "Send questions through GitHub Issues. Issues are public, so do not include personal information.",
        ],
        links: [{ label: "GitHub Issues", href: ISSUES }],
      },
    ],
    updated: "Effective December 30, 2026.",
  },
  ja: {
    title: "プライバシー",
    summary:
      "XSS Playground が扱う情報と、利用している外部サービスについて説明します。",
    sections: [
      {
        title: "直接収集しない情報",
        body: [
          "会員登録はなく、名前やメールアドレスは求めません。シミュレーターに書いたコードはブラウザ内の隔離された iframe でのみ実行され、入力プレビューの内容とともにサーバーには送信しません。",
          "サイトを開くとき、ホスティングサービスが IP アドレス、ブラウザの種類、直前のページの URL などのアクセスログを処理することがあります。",
          "言語を切り替えると、選んだ言語を覚えるために Cookie を 1 つ（lang）ブラウザに 1 年間保存します。この Cookie に入るのは言語コードだけです。",
        ],
      },
      {
        title: "テストコードと確認ページ",
        body: [
          "テストコードは Cookie、ストレージの値、入力内容を読みません。シナリオ名、実行されたサイトのアドレス、結果だけを確認ページに渡します。",
          "確認ページではアクセス解析も広告も使いません。",
        ],
      },
      {
        title: "アクセス解析",
        body: [
          "どのページがよく使われるかを知るために Google Analytics を使います。どのシナリオのコードやスキルのファイル、コマンド、チェックの依頼文がコピーまたはダウンロードされたか、どのリンクからシミュレーターが開かれたか、どの例と設定でシミュレーターが実行されたかも記録します。コピーした文章、チェック画面で選んだ結果、シミュレーターに入力したコード、実行結果は送信しません。その際に Cookie が保存されることがあります。",
        ],
        links: [{ label: "Google Analytics を無効にする", href: GA_OPT_OUT }],
      },
      {
        title: "広告",
        body: [
          "ホームとシナリオのページに Google AdSense の広告が表示されることがあります。Google などの第三者は Cookie を使い、このサイトや他のサイトへのアクセス履歴に基づいて広告を表示することがあります。",
          "パーソナライズ広告は Google の広告設定で無効にできます。",
        ],
        links: [
          { label: "Google の広告設定", href: AD_SETTINGS },
          { label: "Google による情報の使い方", href: PARTNER_SITES },
        ],
      },
      {
        title: "フォーラム",
        body: [
          "フォーラムのページを開くと、ブラウザが GitHub から公開されている Issue を読み込みます。投稿は GitHub で行い、GitHub のプライバシーポリシーに従います。",
        ],
      },
      {
        title: "お問い合わせ",
        body: [
          "ご質問は GitHub の Issue でお知らせください。公開される場所なので、個人情報は書かないでください。",
        ],
        links: [{ label: "GitHub の Issue", href: ISSUES }],
      },
    ],
    updated: "2026 年 12 月 30 日から適用します。",
  },
  zh: {
    title: "隐私说明",
    summary: "说明 XSS Playground 会处理哪些信息，以及使用了哪些外部服务。",
    sections: [
      {
        title: "我们不直接收集的信息",
        body: [
          "本站无需注册，也不会收集你的姓名或邮箱。你在模拟器中填写的代码只会在浏览器内隔离的 iframe 中执行，它和输入预览中的内容都不会发送到服务器。",
          "打开网站时，托管服务可能会处理 IP 地址、浏览器类型、上一页地址等访问记录。",
          "切换语言时，我们会在浏览器中保存一个 Cookie（lang）一年，用来记住你选择的语言。其中只包含语言代码。",
        ],
      },
      {
        title: "测试代码与确认页面",
        body: [
          "测试代码不会读取 Cookie、存储的值或用户输入，只会向确认页面传递场景名称、运行所在的网站地址和结果。",
          "确认页面不使用访问统计和广告。",
        ],
      },
      {
        title: "访问统计",
        body: [
          "我们使用 Google Analytics 了解哪些页面更常用。我们还会记录复制或下载了哪个场景的代码、技能文件、命令或检测请求，通过哪个链接打开了模拟器，以及使用哪个示例和设置运行了模拟器。我们不会发送复制的文字、在检测页面标记的结果、在模拟器中输入的代码或运行结果。过程中可能会保存 Cookie。",
        ],
        links: [{ label: "停用 Google Analytics", href: GA_OPT_OUT }],
      },
      {
        title: "广告",
        body: [
          "首页和场景页面可能会显示 Google AdSense 广告。包括 Google 在内的第三方供应商会使用 Cookie，根据你对本网站和其他网站的访问记录投放广告。",
          "你可以在 Google 广告设置中关闭个性化广告。",
        ],
        links: [
          { label: "Google 广告设置", href: AD_SETTINGS },
          { label: "Google 如何使用信息", href: PARTNER_SITES },
        ],
      },
      {
        title: "论坛",
        body: [
          "打开论坛页面时，浏览器会从 GitHub 加载公开的 Issue。帖子在 GitHub 上发布，并遵循 GitHub 的隐私政策。",
        ],
      },
      {
        title: "联系我们",
        body: [
          "如有疑问，请通过 GitHub Issue 告诉我们。该页面是公开的，请勿填写个人信息。",
        ],
        links: [{ label: "GitHub Issue", href: ISSUES }],
      },
    ],
    updated: "自 2026 年 12 月 30 日起生效。",
  },
};
