import type { Locale } from "@/shared/config";

export interface ILearnI18n {
  title: string;
  summary: string;
  methodologyTitle: string;
  methodology: string[];
  surfacesTitle: string;
  surfaces: { title: string; body: string }[];
  defensesTitle: string;
  defenses: string[];
  storiesTitle: string;
  stories: { title: string; body: string }[];
  referencesTitle: string;
  references: { label: string; href: string }[];
}

export const I18N: Record<Locale, ILearnI18n> = {
  ko: {
    title: "XSS 학습 노트",
    summary:
      "PayloadsAllTheThings, OWASP, MDN 자료를 바탕으로 이 플레이그라운드가 다루는 XSS 공격면과 방어 체크리스트를 실무 관점으로 정리했습니다.",
    methodologyTitle: "테스트 방법",
    methodology: [
      "먼저 입력이 어디에 출력되는지 확인합니다. HTML 텍스트, 속성, URL, JavaScript 문자열, CSS, DOM 조작, iframe 중 어디인지에 따라 방법이 달라집니다.",
      "출력 위치에 맞는 테스트 코드를 하나씩 넣고, 실행됐는지와 함께 어떤 정책이 막았는지 기록합니다.",
      "사용자 화면만 보지 말고 관리자 콘솔, 알림, 메일, 로그 뷰어, 미리보기처럼 나중에 열리는 화면도 같은 코드로 확인합니다.",
    ],
    surfacesTitle: "놓치기 쉬운 공격면",
    surfaces: [
      {
        title: "HTML / 속성",
        body: "script 태그를 지워도 onerror, autofocus/onfocus, SVG onload, 속성 따옴표 탈출이 남을 수 있습니다.",
      },
      {
        title: "URL / 프로토콜",
        body: "href, src, action, data 속성에서는 javascript:, data:text/html, 인코딩된 프로토콜을 정규화한 뒤 허용 목록으로 검증해야 합니다.",
      },
      {
        title: "DOM 조작",
        body: "location, hash, postMessage, 저장소의 값을 innerHTML, insertAdjacentHTML, eval 같은 API로 넘기면 서버 로그도 남지 않고 실행됩니다.",
      },
      {
        title: "서식 있는 글 / Markdown",
        body: "ProseMirror, Markdown, MDX 렌더러는 저장 형식과 최종 HTML이 다릅니다. 마지막에 출력되는 HTML을 기준으로 sanitize해야 합니다.",
      },
      {
        title: "iframe 임베드",
        body: "태그를 허용하는 것으로 끝나지 않습니다. URL의 호스트와 프로토콜, sandbox, allow 속성, referrer 정책을 함께 확인하세요.",
      },
      {
        title: "파일 / Blind XSS",
        body: "SVG/HTML 업로드와 관리자 검수 화면은 나중에 실행되는 저장형 XSS의 대표적인 지점입니다.",
      },
    ],
    defensesTitle: "방어 체크리스트",
    defenses: [
      "출력 위치에 맞게 인코딩하고, HTML이 필요한 곳에만 검증된 sanitizer를 사용합니다.",
      "URL은 디코딩하고 정규화한 뒤 프로토콜과 호스트 허용 목록으로 검증합니다.",
      "위험한 DOM 조작은 textContent, setAttribute, createElement 같은 안전한 API로 바꿉니다.",
      "DOMPurify를 쓴다면 허용할 태그, 속성, URL 정책을 기능별로 문서화하고 테스트합니다.",
      "iframe은 필요한 호스트만 허용하고 sandbox는 가장 엄격한 값에서 시작합니다.",
      "CSP는 보조 안전망입니다. HTML sanitize를 대신하는 유일한 방어선으로 쓰지 않습니다.",
    ],
    storiesTitle: "함께 이야기하고 싶은 고민",
    stories: [
      {
        title: "커뮤니티 에디터와 iframe 임베드",
        body: "ProseMirror로 저장한 글을 별도 렌더러로 보여 주면서 XSS 위험이 생겨 DOMPurify를 적용했습니다. 남은 문제는 임베드입니다. 영상, 코드, 문서, 지도처럼 사용자가 넣고 싶은 링크가 다양할 때, iframe을 호스트 허용 목록만으로 관리하는 것이 현실적인지 함께 이야기하고 싶습니다.",
      },
      {
        title: "닉네임과 아이콘 렌더링",
        body: "프로필 항목은 작아서 놓치기 쉽습니다. 닉네임이 속성으로 들어가거나 아이콘 URL이 별도 렌더러를 거치면 댓글, 알림, 관리자 목록까지 저장형 XSS가 퍼질 수 있습니다.",
      },
    ],
    referencesTitle: "참고 자료",
    references: [
      {
        label: "PayloadsAllTheThings - XSS Injection",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
      {
        label: "OWASP XSS Prevention Cheat Sheet",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      },
      {
        label: "OWASP DOM based XSS Prevention",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      },
      {
        label: "MDN - Cross-site scripting",
        href: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS",
      },
    ],
  },
  en: {
    title: "XSS Learning Notes",
    summary:
      "A practical map of XSS attack surfaces and defense checks, based on PayloadsAllTheThings, OWASP, and MDN.",
    methodologyTitle: "Testing Method",
    methodology: [
      "Identify the output context first: HTML text, attribute, URL, JavaScript string, CSS, DOM sink, or iframe wrapper.",
      "Paste context-specific payloads one by one, and record not only whether they execute but which policy blocks them.",
      "Test delayed surfaces too: admin consoles, notifications, mail, log viewers, previews, and search indexers.",
    ],
    surfacesTitle: "Commonly Missed Surfaces",
    surfaces: [
      {
        title: "HTML / attribute",
        body: "Removing script tags is not enough if event handlers, SVG onload, autofocus/onfocus, or quote breakouts survive.",
      },
      {
        title: "URL / protocol",
        body: "href, src, action, and data need protocol allowlists after decoding and normalization.",
      },
      {
        title: "DOM sink",
        body: "location, hash, postMessage, or storage values become DOM XSS when they reach innerHTML or string-eval APIs.",
      },
      {
        title: "Rich text / Markdown",
        body: "ProseMirror, Markdown, and MDX often store one format and render another. Sanitize the final HTML.",
      },
      {
        title: "iframe embed",
        body: "Embed safety needs host/protocol allowlists, sandbox, allow attributes, and referrer policy, not just tag filtering.",
      },
      {
        title: "Files / Blind XSS",
        body: "SVG/HTML uploads and admin review screens are classic delayed stored-XSS surfaces.",
      },
    ],
    defensesTitle: "Defense Checklist",
    defenses: [
      "Apply output encoding per context, and use a trusted sanitizer only where HTML is truly needed.",
      "Normalize URLs, then validate protocol and host allowlists.",
      "Replace DOM sinks with structured APIs such as textContent, setAttribute, and createElement.",
      "If you use DOMPurify, document and test allowed tags, attributes, and URL policy per product feature.",
      "Allow only necessary iframe hosts and start with a conservative sandbox.",
      "Use CSP as a safety net, not as the only layer that stands in for sanitization.",
    ],
    storiesTitle: "Real Product Questions To Discuss",
    stories: [
      {
        title: "Community editor and iframe embeds",
        body: "A ProseMirror editor saved content to a database, then a separate renderer displayed it. Sanitization with DOMPurify helped, but iframe embeds raised a hard question: when users want many providers, is host allowlisting still the right operational model?",
      },
      {
        title: "Nickname and icon rendering",
        body: "Profile fields look small, but they are reused everywhere. A nickname in an attribute or an icon URL through a custom renderer can spread stored XSS into comments, notifications, and admin lists.",
      },
    ],
    referencesTitle: "References",
    references: [
      {
        label: "PayloadsAllTheThings - XSS Injection",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
      {
        label: "OWASP XSS Prevention Cheat Sheet",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      },
      {
        label: "OWASP DOM based XSS Prevention",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      },
      {
        label: "MDN - Cross-site scripting",
        href: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS",
      },
    ],
  },
  ja: {
    title: "XSS 学習ノート",
    summary:
      "PayloadsAllTheThings、OWASP、MDN の資料をもとに、XSS の攻撃面と防御のチェック項目を実務向けに整理しました。",
    methodologyTitle: "テスト方法",
    methodology: [
      "まず、入力がどこに出力されるかを確認します。HTML のテキスト、属性、URL、JavaScript の文字列、CSS、DOM 操作、iframe のどこかによって方法が変わります。",
      "出力位置に合ったテストコードを一つずつ入れ、実行されたかどうかと、どのポリシーが止めたかを記録します。",
      "ユーザー画面だけでなく、管理画面、通知、メール、ログ、プレビューなど後から開く画面も同じコードで確認します。",
    ],
    surfacesTitle: "見落としやすい攻撃面",
    surfaces: [
      {
        title: "HTML / 属性",
        body: "script タグを取り除いても、onerror、autofocus/onfocus、SVG の onload、属性の引用符からの脱出が残ることがあります。",
      },
      {
        title: "URL / プロトコル",
        body: "href、src、action、data 属性では、javascript:、data:text/html、エンコードされたプロトコルを正規化してから許可リストで検証します。",
      },
      {
        title: "DOM 操作",
        body: "location、hash、postMessage、ストレージの値を innerHTML や eval などの API に渡すと、サーバーのログに残らずに実行されます。",
      },
      {
        title: "リッチテキスト / Markdown",
        body: "ProseMirror、Markdown、MDX では、保存形式と最終的な HTML が異なります。最後に出力される HTML をサニタイズしてください。",
      },
      {
        title: "iframe の埋め込み",
        body: "タグを許可するだけでは不十分です。URL のホストとプロトコル、sandbox、allow 属性、リファラーポリシーも合わせて確認します。",
      },
      {
        title: "ファイル / Blind XSS",
        body: "SVG や HTML のアップロードと管理者の確認画面は、後から実行される蓄積型 XSS の代表的な場所です。",
      },
    ],
    defensesTitle: "防御チェックリスト",
    defenses: [
      "出力位置に合わせてエンコードし、HTML が必要な場所だけで信頼できるサニタイザーを使います。",
      "URL はデコードと正規化の後、プロトコルとホストの許可リストで検証します。",
      "危険な DOM 操作は、textContent、setAttribute、createElement などの安全な API に置き換えます。",
      "DOMPurify を使うなら、許可するタグ、属性、URL ポリシーを機能ごとに文書化してテストします。",
      "iframe は必要なホストだけを許可し、sandbox は最も厳しい値から始めます。",
      "CSP は補助の安全網です。サニタイズに代わる唯一の防御にはしません。",
    ],
    storiesTitle: "一緒に議論したい実際の悩み",
    stories: [
      {
        title: "コミュニティのエディターと iframe の埋め込み",
        body: "ProseMirror で保存した記事を別のレンダラーで表示したことで XSS の危険が生まれ、DOMPurify を適用しました。残る課題は埋め込みです。動画、コード、文書、地図など、ユーザーが使いたいリンクが多様なとき、ホストの許可リストだけで iframe を管理し続けられるのかを議論したいと考えています。",
      },
      {
        title: "ニックネームとアイコンの表示",
        body: "プロフィールの項目は小さく、見落としがちです。ニックネームが属性に入ったり、アイコンの URL が独自のレンダラーを通ったりすると、コメント、通知、管理者用の一覧まで蓄積型 XSS が広がることがあります。",
      },
    ],
    referencesTitle: "参考資料",
    references: [
      {
        label: "PayloadsAllTheThings - XSS Injection",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
      {
        label: "OWASP XSS Prevention Cheat Sheet",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      },
      {
        label: "OWASP DOM based XSS Prevention",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      },
      {
        label: "MDN - Cross-site scripting",
        href: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS",
      },
    ],
  },
  zh: {
    title: "XSS 学习笔记",
    summary:
      "根据 PayloadsAllTheThings、OWASP 和 MDN 的资料，从实践角度整理 XSS 攻击面与防护检查项。",
    methodologyTitle: "测试方法",
    methodology: [
      "先确认输入输出到哪里。位于 HTML 文本、属性、URL、JavaScript 字符串、CSS、DOM 操作还是 iframe，测试方法各不相同。",
      "逐个放入与输出位置相符的测试代码，记录是否运行，以及由哪条策略拦截。",
      "不要只看用户页面，还要用同样的代码检查管理后台、通知、邮件、日志、预览等稍后打开的页面。",
    ],
    surfacesTitle: "容易遗漏的攻击面",
    surfaces: [
      {
        title: "HTML / 属性",
        body: "即使移除了 script 标签，onerror、autofocus/onfocus、SVG onload 或属性引号逃逸仍可能存在。",
      },
      {
        title: "URL / 协议",
        body: "对 href、src、action、data 属性，应先规范化 javascript:、data:text/html 和经过编码的协议，再用允许列表校验。",
      },
      {
        title: "DOM 操作",
        body: "把 location、hash、postMessage 或存储中的值传给 innerHTML、eval 等 API 时，代码会直接运行，且不会留下服务器日志。",
      },
      {
        title: "富文本 / Markdown",
        body: "ProseMirror、Markdown、MDX 的存储格式与最终 HTML 不同。应净化最后输出的 HTML。",
      },
      {
        title: "iframe 嵌入",
        body: "只允许标签是不够的，还要检查 URL 的主机和协议、sandbox、allow 属性以及 referrer 策略。",
      },
      {
        title: "文件 / Blind XSS",
        body: "SVG、HTML 上传和管理员审核页面，是存储型 XSS 稍后运行的典型位置。",
      },
    ],
    defensesTitle: "防护清单",
    defenses: [
      "按输出位置编码，只在确实需要 HTML 的地方使用可信的净化器。",
      "URL 先解码并规范化，再用协议和主机允许列表校验。",
      "用 textContent、setAttribute、createElement 等安全 API 代替危险的 DOM 操作。",
      "使用 DOMPurify 时，按功能记录并测试允许的标签、属性和 URL 策略。",
      "iframe 只允许必要的主机，sandbox 从最严格的设置开始。",
      "CSP 是辅助的安全网，不应成为代替净化的唯一防线。",
    ],
    storiesTitle: "想一起讨论的实际问题",
    stories: [
      {
        title: "社区编辑器与 iframe 嵌入",
        body: "用 ProseMirror 保存的文章由另一个渲染器显示后，出现了 XSS 风险，因此使用了 DOMPurify。剩下的问题是嵌入功能。当用户想嵌入视频、代码、文档、地图等各种链接时，只靠主机允许列表管理 iframe 是否可行，希望与大家讨论。",
      },
      {
        title: "昵称与图标渲染",
        body: "个人资料字段很小，容易被忽略。如果昵称进入属性，或图标 URL 经过自定义渲染器，存储型 XSS 就可能扩散到评论、通知和管理员列表。",
      },
    ],
    referencesTitle: "参考资料",
    references: [
      {
        label: "PayloadsAllTheThings - XSS Injection",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
      {
        label: "OWASP XSS Prevention Cheat Sheet",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      },
      {
        label: "OWASP DOM based XSS Prevention",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html",
      },
      {
        label: "MDN - Cross-site scripting",
        href: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS",
      },
    ],
  },
};
