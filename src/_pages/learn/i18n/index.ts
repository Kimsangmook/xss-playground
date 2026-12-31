import type { Locale } from "@/shared/config";

export type TCategory = "encoding" | "validation" | "isolation";
export type TSurface = "html" | "dom" | "url" | "iframe";

interface IItem {
  title: string;
  body: string;
}

export interface ILearnI18n {
  title: string;
  summary: string;
  tocLabel: string;
  threats: { title: string; intro: string; items: IItem[] };
  method: { title: string; steps: string[]; skillLink: string };
  /** 출력 자리마다 지킬 원칙 하나와, 그 자리의 예시에서 확인할 것 */
  byOutput: {
    title: string;
    intro: string;
    categories: Record<TCategory, string>;
    groups: {
      surface: TSurface;
      label: string;
      rule: string;
      examples: { category: TCategory; title: string; check: string }[];
    }[];
    commonLabel: string;
    common: string[];
  };
  /** items의 순서는 model/surfaceScenarios.ts와 맞춘다. */
  surfaces: { title: string; relatedLabel: string; items: IItem[] };
  sanitize: { title: string; intro: string; items: IItem[] };
  stories: { title: string; items: IItem[]; forumLink: string };
  references: { title: string; links: { label: string; href: string }[] };
  /** 수정 전후 코드가 있는 방어 방법 화면으로 가는 링크 */
  defenseLink: string;
}

export const I18N: Record<Locale, ILearnI18n> = {
  ko: {
    title: "XSS 학습 노트",
    summary:
      "PayloadsAllTheThings, OWASP, MDN 자료를 바탕으로 XSS 공격면과 방어 방법을 정리했습니다.",
    tocLabel: "이 글의 순서",
    threats: {
      title: "XSS 위협 요약",
      intro:
        "Hacker101 CTF와 PortSwigger Web Security Academy의 XSS 자료를 참고해, 이 프로젝트에서 테스트할 위험을 정리했습니다.",
      items: [
        {
          title: "반사형 XSS",
          body: "URL, 검색어, 오류 메시지처럼 요청에 담긴 입력값이 이스케이프 없이 응답 HTML에 그대로 반영될 때 발생합니다.",
        },
        {
          title: "저장형 XSS",
          body: "댓글, 프로필, 문서 본문 등 저장된 사용자 입력이 나중에 다른 사용자의 화면에서 스크립트로 실행될 때 발생합니다.",
        },
        {
          title: "DOM 기반 XSS",
          body: "클라이언트 코드가 location, hash, postMessage처럼 신뢰할 수 없는 값을 innerHTML, eval 같은 위험한 싱크(sink)에 넘길 때 발생합니다.",
        },
        {
          title: "필터 / CSP 우회",
          body: "이벤트 핸들러, SVG/MathML, javascript: URL, 인코딩, 템플릿 문법이 허술한 블랙리스트 필터나 불완전한 CSP를 우회하는지 확인해야 합니다.",
        },
        {
          title: "계정 권한 악용",
          body: "XSS가 실행되면 사용자의 권한으로 요청을 보내거나 화면을 조작하고, 접근 가능한 데이터와 세션 상태를 악용할 수 있습니다.",
        },
        {
          title: "피싱 / 정보 유출",
          body: "iframe, 오버레이, 알림, 클립보드, postMessage를 이용해 로그인 정보 입력을 유도하거나, 화면에서 읽을 수 있는 정보를 외부로 유출할 수 있습니다.",
        },
      ],
    },
    method: {
      title: "테스트 방법",
      steps: [
        "먼저 입력값이 어느 컨텍스트에 출력되는지 확인합니다. HTML 텍스트, 속성, URL, JavaScript 문자열, CSS, DOM 조작, iframe 중 어디인지에 따라 테스트 방법이 달라집니다.",
        "출력 위치에 맞는 테스트 코드를 하나씩 입력하고, 실행 여부와 함께 어떤 정책이 차단했는지 기록합니다.",
        "사용자 화면뿐 아니라 관리자 콘솔, 알림, 메일, 로그 뷰어, 미리보기처럼 나중에 열리는 화면도 같은 코드로 확인합니다.",
      ],
      skillLink: "AI 코딩 도구에 이 점검을 맡기는 XSS 점검 스킬",
    },
    byOutput: {
      title: "출력 위치별 방어 점검",
      intro: "입력값이 출력되는 위치별로 확인할 항목입니다.",
      categories: {
        encoding: "출력 처리",
        validation: "입력 검증",
        isolation: "격리",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "출력 컨텍스트에 맞게 인코딩하고, HTML이 꼭 필요한 곳에만 검증된 sanitizer를 사용합니다.",
          examples: [
            {
              category: "encoding",
              title: "저장된 댓글",
              check:
                "댓글 본문은 자동 이스케이프되는 텍스트 바인딩으로 출력합니다. 태그 형태의 입력도 문자 그대로 표시되는지 확인하세요.",
            },
            {
              category: "encoding",
              title: "리치 텍스트",
              check:
                "에디터가 생성한 최종 HTML에 검증된 sanitizer를 적용하고, 허용한 서식만 남는지 확인하세요.",
            },
          ],
        },
        {
          surface: "dom",
          label: "DOM",
          rule: "위험한 DOM 조작은 textContent, setAttribute, createElement 같은 안전한 API로 바꿉니다.",
          examples: [
            {
              category: "encoding",
              title: "실시간 검색 미리보기",
              check:
                "검색어를 textContent로 표시하고, 미리보기의 DOM 구조가 입력에 따라 바뀌지 않는지 확인하세요.",
            },
            {
              category: "validation",
              title: "프레임 메시지 수신",
              check:
                "메시지의 origin과 데이터 형식을 검증한 뒤, 검증을 통과한 데이터만 텍스트로 표시하세요.",
            },
          ],
        },
        {
          surface: "url",
          label: "URL",
          rule: "URL은 디코딩하고 정규화한 뒤 프로토콜과 호스트 허용 목록으로 검증합니다.",
          examples: [
            {
              category: "validation",
              title: "사용자가 등록한 링크",
              check:
                "URL을 파싱한 뒤 프로토콜이 허용 목록에 있는지 확인하고, 필요하면 호스트도 검증하세요.",
            },
          ],
        },
        {
          surface: "iframe",
          label: "iframe",
          rule: "iframe은 필요한 호스트만 허용하고 sandbox는 가장 엄격한 값에서 시작합니다.",
          examples: [
            {
              category: "isolation",
              title: "외부 콘텐츠 임베드",
              check:
                "허용한 origin만 임베드하고, sandbox에는 콘텐츠에 필요한 권한만 부여하세요.",
            },
          ],
        },
      ],
      commonLabel: "공통",
      common: [
        "DOMPurify를 쓴다면 허용할 태그, 속성, URL 정책을 기능별로 문서화하고 테스트합니다.",
        "CSP는 보조 안전망입니다. sanitize를 대신하는 유일한 방어 수단으로 쓰지 마세요.",
      ],
    },
    surfaces: {
      title: "놓치기 쉬운 공격면",
      relatedLabel: "관련 시나리오",
      items: [
        {
          title: "HTML / 속성",
          body: "script 태그를 지워도 onerror, autofocus/onfocus, SVG onload, 속성 따옴표 탈출 같은 우회 경로가 남을 수 있습니다.",
        },
        {
          title: "URL / 프로토콜",
          body: "href, src, action, data 속성에서는 javascript:, data:text/html, 인코딩된 프로토콜을 정규화한 뒤 허용 목록으로 검증해야 합니다.",
        },
        {
          title: "DOM 조작",
          body: "location, hash, postMessage, 스토리지의 값을 innerHTML, insertAdjacentHTML, eval 같은 API로 넘기면 서버 로그에 흔적도 없이 실행됩니다.",
        },
        {
          title: "리치 텍스트 / Markdown",
          body: "ProseMirror, Markdown, MDX 렌더러는 저장 형식과 최종 HTML이 다릅니다. 최종 렌더링되는 HTML을 기준으로 sanitize해야 합니다.",
        },
        {
          title: "iframe 임베드",
          body: "태그만 허용한다고 끝이 아닙니다. URL의 호스트와 프로토콜, sandbox, allow 속성, referrer 정책을 함께 확인하세요.",
        },
        {
          title: "파일 / Blind XSS",
          body: "SVG/HTML 업로드와 관리자 검수 화면은 저장형 XSS가 뒤늦게 실행되는 대표적인 지점입니다.",
        },
      ],
    },
    sanitize: {
      title: "HTML sanitize 실무 가이드",
      intro:
        "사용자가 HTML을 쓸 수 있어야 한다면 문자열 치환이나 블랙리스트 필터에 의존하지 마세요. 출력 컨텍스트에 맞는 인코딩과 검증된 sanitizer를 함께 써야 합니다.",
      items: [
        {
          title: "DOMPurify",
          body: "HTML, SVG, MathML에서 실행 가능한 위험 요소를 제거하는 대표적인 sanitizer입니다. dangerouslySetInnerHTML, Markdown/MDX 렌더러, 리치 텍스트처럼 HTML을 의도적으로 렌더링하는 곳에만 사용하세요.",
        },
        {
          title: "Node.js / SSR",
          body: "서버에서 쓰려면 DOM 구현이 필요합니다. Node.js에서는 최신 jsdom과 함께 쓰고, 클라이언트와 서버의 허용 목록이 어긋나지 않도록 설정을 공유하고 테스트하세요.",
        },
        {
          title: "정책 문서화",
          body: "허용할 태그, 속성, URL 프로토콜과 호스트, iframe sandbox, CSP를 기능별로 기록하세요. sanitize한 HTML을 다른 렌더러가 다시 가공하면 방어가 무력화될 수 있습니다.",
        },
      ],
    },
    stories: {
      title: "함께 이야기하고 싶은 고민",
      items: [
        {
          title: "커뮤니티 에디터와 iframe 임베드",
          body: "ProseMirror로 저장한 글을 별도 렌더러로 보여 주다 보니 XSS 위험이 생겨 DOMPurify를 적용했습니다. 남은 문제는 임베드입니다. 영상, 코드, 문서, 지도처럼 사용자가 넣고 싶어 하는 링크가 다양할 때, iframe을 호스트 허용 목록만으로 운영하는 게 현실적인지 함께 이야기하고 싶습니다.",
        },
        {
          title: "닉네임과 아이콘 렌더링",
          body: "프로필 필드는 사소해 보여서 놓치기 쉽습니다. 닉네임이 속성 값으로 들어가거나 아이콘 URL이 별도 렌더러를 거치면 댓글, 알림, 관리자 목록까지 저장형 XSS가 퍼질 수 있습니다.",
        },
      ],
      forumLink: "포럼에서 이야기하기",
    },
    defenseLink: "수정 전후 코드와 sanitize 실무 주의점은 방어 방법에서 보기",
    references: {
      title: "참고 자료",
      links: [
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
        {
          label: "Hacker101 CTF write-ups",
          href: "https://github.com/8r0wn13/hacker101_ctf",
        },
        {
          label: "PortSwigger XSS overview",
          href: "https://portswigger.net/web-security/cross-site-scripting",
        },
        {
          label: "PortSwigger XSS cheat sheet",
          href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
        },
        {
          label: "DOMPurify GitHub",
          href: "https://github.com/cure53/DOMPurify",
        },
        {
          label: "DOMPurify npm",
          href: "https://www.npmjs.com/package/dompurify",
        },
        {
          label: "DOMPurify on Node.js",
          href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
        },
        {
          label: "OWASP HTML Sanitization",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
        },
      ],
    },
  },
  en: {
    title: "XSS Learning Notes",
    summary:
      "A practical map of XSS attack surfaces and defense checks, based on PayloadsAllTheThings, OWASP, and MDN.",
    tocLabel: "On this page",
    threats: {
      title: "XSS threat map",
      intro:
        "Based on the Hacker101 CTF XSS Playground categories and PortSwigger Web Security Academy guidance, this project groups the risks worth testing into these areas.",
      items: [
        {
          title: "Reflected XSS",
          body: "Request data such as a query string, search term, or error message is echoed straight into the response HTML without proper output encoding.",
        },
        {
          title: "Stored XSS",
          body: "Saved input such as comments, profiles, or document bodies is later rendered to other users as active content.",
        },
        {
          title: "DOM-based XSS",
          body: "Client-side code reads untrusted values from location, hash, postMessage, or storage and passes them to dangerous sinks such as innerHTML or string-based timers.",
        },
        {
          title: "Filter / CSP bypass",
          body: "Event handlers, SVG/MathML, javascript: URLs, encodings, and template syntax can slip past weak blocklists or an incomplete CSP.",
        },
        {
          title: "Account abuse",
          body: "Once a script runs, it acts with the user's privileges: it can send requests, manipulate the page, and read anything the user can.",
        },
        {
          title: "Phishing / exfiltration",
          body: "iframes, overlays, notifications, clipboard hooks, and postMessage can trick users into entering credentials or exfiltrate whatever the page can read.",
        },
      ],
    },
    method: {
      title: "How to test",
      steps: [
        "Identify the output context first: HTML text, attribute, URL, JavaScript string, CSS, DOM sink, or iframe.",
        "Try the test codes for that context one at a time, and record not just whether each one executes but which policy blocked it.",
        "Test the places where input shows up later too: admin consoles, notifications, email, log viewers, and previews.",
      ],
      skillLink:
        "Let your AI coding tool run this check with the XSS check skill",
    },
    byOutput: {
      title: "Defense checks by output context",
      intro: "What to verify in each context where input is rendered.",
      categories: {
        encoding: "Output handling",
        validation: "Input validation",
        isolation: "Isolation",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "Encode output for its context, and use a trusted sanitizer only where you really need HTML.",
          examples: [
            {
              category: "encoding",
              title: "Stored comments",
              check:
                "Render comment bodies through an auto-escaping text binding. Verify that tag-like input shows up as literal text.",
            },
            {
              category: "encoding",
              title: "Rich-text posts",
              check:
                "Run the editor's final HTML through a maintained sanitizer and verify that only the formatting you allow survives.",
            },
          ],
        },
        {
          surface: "dom",
          label: "DOM",
          rule: "Replace dangerous DOM sinks with safe APIs such as textContent, setAttribute, and createElement.",
          examples: [
            {
              category: "encoding",
              title: "Live search previews",
              check:
                "Render the search term with textContent and verify that input can’t change the preview’s DOM structure.",
            },
            {
              category: "validation",
              title: "Messages from another frame",
              check:
                "Validate the origin and shape of each message, then render approved data as text.",
            },
          ],
        },
        {
          surface: "url",
          label: "URL",
          rule: "Decode and normalize URLs, then validate them against protocol and host allowlists.",
          examples: [
            {
              category: "validation",
              title: "User-submitted links",
              check:
                "Parse each URL, then check its protocol, and its host where needed, against your allowlist.",
            },
          ],
        },
        {
          surface: "iframe",
          label: "iframe",
          rule: "Allow only the iframe hosts you need, and start from the strictest sandbox.",
          examples: [
            {
              category: "isolation",
              title: "Third-party embeds",
              check:
                "Embed only allowed origins, and grant only the sandbox permissions the content needs.",
            },
          ],
        },
      ],
      commonLabel: "Everywhere",
      common: [
        "If you use DOMPurify, document and test the allowed tags, attributes, and URL policy for each feature.",
        "Treat CSP as a safety net, not as a substitute for sanitization.",
      ],
    },
    surfaces: {
      title: "Commonly missed attack surfaces",
      relatedLabel: "Related scenarios",
      items: [
        {
          title: "HTML / attribute",
          body: "Stripping script tags isn’t enough if onerror, autofocus/onfocus, SVG onload, or attribute quote breakouts survive.",
        },
        {
          title: "URL / protocol",
          body: "For href, src, action, and data attributes, normalize javascript:, data:text/html, and encoded protocols first, then validate against an allowlist.",
        },
        {
          title: "DOM sink",
          body: "When values from location, hash, postMessage, or storage reach innerHTML, insertAdjacentHTML, or eval, they execute without leaving a trace in server logs.",
        },
        {
          title: "Rich text / Markdown",
          body: "ProseMirror, Markdown, and MDX store one format and render another. Sanitize the final HTML that actually gets rendered.",
        },
        {
          title: "iframe embed",
          body: "Allowing the tag is only the start. Check the URL’s host and protocol, sandbox, the allow attribute, and referrer policy together.",
        },
        {
          title: "Files / Blind XSS",
          body: "SVG/HTML uploads and admin review screens are classic spots where stored XSS fires later.",
        },
      ],
    },
    sanitize: {
      title: "Practical HTML sanitization",
      intro:
        "If users must be able to write HTML, don’t rely on string replacement or blocklists. Pair context-aware output encoding with a well-tested sanitizer.",
      items: [
        {
          title: "DOMPurify",
          body: "DOMPurify is a widely used sanitizer that strips anything executable from HTML, SVG, and MathML. Use it only where HTML is intentionally rendered, such as dangerouslySetInnerHTML, Markdown/MDX output, or rich text rendering.",
        },
        {
          title: "Node.js / SSR",
          body: "Server-side sanitization needs a DOM implementation. In Node.js, pair DOMPurify with an up-to-date jsdom, and share one config so the client and server allowlists don’t drift apart.",
        },
        {
          title: "Document the policy",
          body: "Record allowed tags, attributes, URL protocols/hosts, iframe sandbox, and CSP per feature. If another renderer rewrites the HTML after sanitization, the protection can be undone.",
        },
      ],
    },
    stories: {
      title: "Real-world questions to discuss",
      items: [
        {
          title: "Community editor and iframe embeds",
          body: "Posts saved from a ProseMirror editor were displayed by a separate renderer, which opened an XSS hole, so we added DOMPurify. Embeds are the open problem: when users want to embed video, code, docs, maps, and more, is managing iframes with a host allowlist alone realistic?",
        },
        {
          title: "Nickname and icon rendering",
          body: "Profile fields look minor and are easy to overlook. A nickname rendered into an attribute, or an icon URL passed through a custom renderer, can spread stored XSS into comments, notifications, and admin lists.",
        },
      ],
      forumLink: "Discuss in the forum",
    },
    defenseLink:
      "See before/after code and sanitizer pitfalls in the defense guide",
    references: {
      title: "References",
      links: [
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
        {
          label: "Hacker101 CTF write-ups",
          href: "https://github.com/8r0wn13/hacker101_ctf",
        },
        {
          label: "PortSwigger XSS overview",
          href: "https://portswigger.net/web-security/cross-site-scripting",
        },
        {
          label: "PortSwigger XSS cheat sheet",
          href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
        },
        {
          label: "DOMPurify GitHub",
          href: "https://github.com/cure53/DOMPurify",
        },
        {
          label: "DOMPurify npm",
          href: "https://www.npmjs.com/package/dompurify",
        },
        {
          label: "DOMPurify on Node.js",
          href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
        },
        {
          label: "OWASP HTML Sanitization",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
        },
      ],
    },
  },
  ja: {
    title: "XSS 学習ノート",
    summary:
      "PayloadsAllTheThings、OWASP、MDN の資料をもとに、XSS の攻撃面と対策のチェック項目を実務向けに整理しました。",
    tocLabel: "このページの内容",
    threats: {
      title: "XSS の主な脅威",
      intro:
        "Hacker101 CTF と PortSwigger Web Security Academy の XSS 資料を参考に、このプロジェクトで確認するリスクを整理しました。",
      items: [
        {
          title: "反射型 XSS",
          body: "クエリ文字列、検索キーワード、エラーメッセージなど、リクエストに含まれる値がエスケープされないままレスポンスの HTML に出力されるケースです。",
        },
        {
          title: "蓄積型 XSS",
          body: "コメント、プロフィール、文書本文などの保存された入力が、後からほかのユーザーの画面でスクリプトとして実行されるケースです。",
        },
        {
          title: "DOM ベースの XSS",
          body: "クライアントのコードが location、hash、postMessage などの信頼できない値を、innerHTML や eval のような危険なシンクに渡すケースです。",
        },
        {
          title: "フィルター / CSP のバイパス",
          body: "イベントハンドラー、SVG/MathML、javascript: URL、エンコーディング、テンプレート構文で、甘いブラックリストや不完全な CSP をバイパスできないか確認します。",
        },
        {
          title: "アカウント権限の悪用",
          body: "スクリプトが実行されると、ユーザーの権限でリクエストを送信したり画面を書き換えたりでき、ユーザーがアクセスできるデータも悪用されます。",
        },
        {
          title: "フィッシング / 情報漏えい",
          body: "iframe、オーバーレイ、通知、クリップボード、postMessage を悪用して、ログイン情報の入力へ誘導したり、画面から読み取れる情報を外部へ送信したりできます。",
        },
      ],
    },
    method: {
      title: "テスト方法",
      steps: [
        "まず、入力値がどのコンテキストに出力されるかを確認します。HTML のテキスト、属性、URL、JavaScript の文字列、CSS、DOM 操作、iframe のどれかによってテスト方法が変わります。",
        "出力箇所に合ったテストコードを 1 つずつ入力し、実行されたかどうかと、どのポリシーでブロックされたかを記録します。",
        "ユーザー向けの画面だけでなく、管理画面、通知、メール、ログビューア、プレビューなど、後から開かれる画面も同じコードで確認します。",
      ],
      skillLink:
        "このチェックを AI コーディングツールに任せる XSS チェックスキル",
    },
    byOutput: {
      title: "出力箇所ごとの対策チェック",
      intro: "入力値の出力箇所ごとに確認する項目です。",
      categories: {
        encoding: "出力処理",
        validation: "入力検証",
        isolation: "隔離",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "出力コンテキストに合わせてエンコードし、HTML が本当に必要な箇所でのみ、信頼できるサニタイザーを使います。",
          examples: [
            {
              category: "encoding",
              title: "保存されたコメント",
              check:
                "本文は自動エスケープされるテキストとして出力し、タグのような入力も文字列のまま表示されることを確認します。",
            },
            {
              category: "encoding",
              title: "リッチテキストの投稿",
              check:
                "エディタが生成した最終的な HTML をメンテナンスされているサニタイザーに通し、許可した書式だけが残ることを確認します。",
            },
          ],
        },
        {
          surface: "dom",
          label: "DOM",
          rule: "危険な DOM 操作は、textContent、setAttribute、createElement などの安全な API に置き換えます。",
          examples: [
            {
              category: "encoding",
              title: "検索のリアルタイムプレビュー",
              check:
                "検索キーワードを textContent で表示し、入力によってプレビューの DOM 構造が変わらないことを確認します。",
            },
            {
              category: "validation",
              title: "別フレームからのメッセージ",
              check:
                "メッセージのオリジンとデータ形式を検証し、検証を通ったデータだけをテキストとして表示します。",
            },
          ],
        },
        {
          surface: "url",
          label: "URL",
          rule: "URL はデコードと正規化の後、プロトコルとホストの許可リストで検証します。",
          examples: [
            {
              category: "validation",
              title: "ユーザーが入力したリンク",
              check:
                "URL をパースし、プロトコルが許可リストにあることを確認します。必要に応じてホストも検証します。",
            },
          ],
        },
        {
          surface: "iframe",
          label: "iframe",
          rule: "iframe は必要なホストだけを許可し、sandbox は最も厳しい値から始めます。",
          examples: [
            {
              category: "isolation",
              title: "外部コンテンツの埋め込み",
              check:
                "許可したオリジンだけを埋め込み、sandbox にはコンテンツに必要な権限だけを付与します。",
            },
          ],
        },
      ],
      commonLabel: "共通",
      common: [
        "DOMPurify を使うなら、許可するタグ、属性、URL ポリシーを機能ごとに文書化してテストします。",
        "CSP はあくまで保険です。サニタイズの代わりとなる唯一の対策にはしないでください。",
      ],
    },
    surfaces: {
      title: "見落としやすい攻撃面",
      relatedLabel: "関連シナリオ",
      items: [
        {
          title: "HTML / 属性",
          body: "script タグを取り除いても、onerror、autofocus/onfocus、SVG の onload、属性の引用符のエスケープ漏れといった抜け道が残ることがあります。",
        },
        {
          title: "URL / プロトコル",
          body: "href、src、action、data 属性では、javascript:、data:text/html、エンコードされたプロトコルを正規化してから許可リストで検証します。",
        },
        {
          title: "DOM 操作",
          body: "location、hash、postMessage、ストレージの値を innerHTML や eval などの API に渡すと、サーバーのログに痕跡を残さずに実行されます。",
        },
        {
          title: "リッチテキスト / Markdown",
          body: "ProseMirror、Markdown、MDX では、保存形式と最終的な HTML が異なります。最終的にレンダリングされる HTML を基準にサニタイズしてください。",
        },
        {
          title: "iframe の埋め込み",
          body: "タグを許可するだけでは不十分です。URL のホストとプロトコル、sandbox、allow 属性、リファラーポリシーもあわせて確認します。",
        },
        {
          title: "ファイル / Blind XSS",
          body: "SVG や HTML のアップロードと管理者のレビュー画面は、蓄積型 XSS が後から発火する典型的な箇所です。",
        },
      ],
    },
    sanitize: {
      title: "HTML サニタイズの実務ガイド",
      intro:
        "ユーザーに HTML の入力を許可する必要があるなら、文字列置換やブラックリストに頼らないでください。出力コンテキストに合ったエンコードと、実績のあるサニタイザーを組み合わせます。",
      items: [
        {
          title: "DOMPurify",
          body: "HTML、SVG、MathML から実行可能な危険要素を取り除く、代表的なサニタイザーです。dangerouslySetInnerHTML、Markdown/MDX の出力、リッチテキストなど、意図的に HTML をレンダリングする箇所でのみ使います。",
        },
        {
          title: "Node.js / SSR",
          body: "サーバー側で使うには DOM の実装が必要です。Node.js では最新の jsdom と組み合わせ、クライアントとサーバーの許可リストがずれないよう、設定を共有してテストします。",
        },
        {
          title: "ポリシーの文書化",
          body: "許可するタグ、属性、URL のプロトコルとホスト、iframe の sandbox、CSP を機能ごとに記録します。サニタイズ後の HTML を別のレンダラーが加工すると、対策が無効になることがあります。",
        },
      ],
    },
    stories: {
      title: "一緒に議論したい現場の悩み",
      items: [
        {
          title: "コミュニティのエディタと iframe の埋め込み",
          body: "ProseMirror で保存した記事を別のレンダラーで表示したことで XSS の危険が生まれ、DOMPurify を適用しました。残る課題は埋め込みです。動画、コード、文書、地図など、ユーザーが埋め込みたいリンクが多岐にわたるとき、ホストの許可リストだけで iframe を運用するのが現実的かどうか、一緒に議論したいと考えています。",
        },
        {
          title: "ニックネームとアイコンの表示",
          body: "プロフィールの項目は些細に見えるため、見落としがちです。ニックネームが属性値に入ったり、アイコンの URL が独自のレンダラーを通ったりすると、コメント、通知、管理者用の一覧まで蓄積型 XSS が広がることがあります。",
        },
      ],
      forumLink: "フォーラムで議論する",
    },
    defenseLink: "修正前後のコードとサニタイズ運用の注意点は対策ガイドで見る",
    references: {
      title: "参考資料",
      links: [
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
        {
          label: "Hacker101 CTF write-ups",
          href: "https://github.com/8r0wn13/hacker101_ctf",
        },
        {
          label: "PortSwigger XSS overview",
          href: "https://portswigger.net/web-security/cross-site-scripting",
        },
        {
          label: "PortSwigger XSS cheat sheet",
          href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
        },
        {
          label: "DOMPurify GitHub",
          href: "https://github.com/cure53/DOMPurify",
        },
        {
          label: "DOMPurify npm",
          href: "https://www.npmjs.com/package/dompurify",
        },
        {
          label: "DOMPurify on Node.js",
          href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
        },
        {
          label: "OWASP HTML Sanitization",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
        },
      ],
    },
  },
  zh: {
    title: "XSS 学习笔记",
    summary:
      "根据 PayloadsAllTheThings、OWASP 和 MDN 的资料，从实战角度梳理 XSS 攻击面与防御检查项。",
    tocLabel: "本页内容",
    threats: {
      title: "XSS 主要威胁",
      intro:
        "参考 Hacker101 CTF 和 PortSwigger Web Security Academy 的 XSS 资料，梳理了本项目要测试的风险。",
      items: [
        {
          title: "反射型 XSS",
          body: "查询参数、搜索关键词、错误信息等请求中的数据未经转义，就被原样输出到响应的 HTML 中。",
        },
        {
          title: "存储型 XSS",
          body: "评论、个人资料、文档正文等已保存的输入，之后在其他用户的页面上被当作脚本执行。",
        },
        {
          title: "DOM 型 XSS",
          body: "客户端代码把 location、hash、postMessage 等不可信的值传给 innerHTML、eval 等危险的 sink。",
        },
        {
          title: "绕过过滤 / CSP",
          body: "要确认事件处理器、SVG/MathML、javascript: URL、编码和模板语法能否绕过不严谨的黑名单或不完整的 CSP。",
        },
        {
          title: "滥用账号权限",
          body: "脚本一旦执行，就能以用户的权限发起请求、篡改页面，并滥用该用户有权访问的数据。",
        },
        {
          title: "钓鱼 / 信息泄露",
          body: "攻击者可以利用 iframe、遮罩层、通知、剪贴板和 postMessage 诱导用户输入登录信息，或把页面上能读到的信息外传。",
        },
      ],
    },
    method: {
      title: "测试方法",
      steps: [
        "先确认输入被输出到哪种上下文：HTML 文本、属性、URL、JavaScript 字符串、CSS、DOM 操作还是 iframe，不同上下文的测试方法不同。",
        "逐个输入与输出位置对应的测试代码，记录是否执行，以及被哪条策略拦截。",
        "不要只看用户侧页面，管理后台、通知、邮件、日志查看器、预览等之后才会打开的页面，也要用同样的代码检查。",
      ],
      skillLink: "把这项检测交给 AI 编程工具的 XSS 检测技能",
    },
    byOutput: {
      title: "按输出位置检查防御",
      intro: "输入被输出到各个位置时需要确认的事项。",
      categories: {
        encoding: "输出处理",
        validation: "输入验证",
        isolation: "隔离",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "按输出上下文编码，只在确实需要 HTML 的地方使用可靠的净化库。",
          examples: [
            {
              category: "encoding",
              title: "已存储的评论",
              check:
                "用自动转义的文本绑定渲染评论正文，确认形似标签的输入会原样显示为文本。",
            },
            {
              category: "encoding",
              title: "富文本帖子",
              check:
                "用仍在维护的净化库处理编辑器生成的最终 HTML，确认只保留允许的格式。",
            },
          ],
        },
        {
          surface: "dom",
          label: "DOM",
          rule: "用 textContent、setAttribute、createElement 等安全 API 代替危险的 DOM 操作。",
          examples: [
            {
              category: "encoding",
              title: "实时搜索预览",
              check:
                "用 textContent 显示搜索关键词，确认输入不会改变预览的 DOM 结构。",
            },
            {
              category: "validation",
              title: "来自其他 frame 的消息",
              check:
                "校验消息的 origin 和数据格式，只把通过校验的数据渲染为文本。",
            },
          ],
        },
        {
          surface: "url",
          label: "URL",
          rule: "URL 先解码并规范化，再用协议和域名白名单校验。",
          examples: [
            {
              category: "validation",
              title: "用户提交的链接",
              check: "先解析 URL，再校验协议是否在白名单内，必要时也校验域名。",
            },
          ],
        },
        {
          surface: "iframe",
          label: "iframe",
          rule: "iframe 只放行必要的域名，sandbox 从最严格的配置开始。",
          examples: [
            {
              category: "isolation",
              title: "第三方嵌入内容",
              check: "只嵌入白名单内的源，sandbox 只授予内容所需的权限。",
            },
          ],
        },
      ],
      commonLabel: "通用",
      common: [
        "使用 DOMPurify 时，按功能记录并测试允许的标签、属性和 URL 策略。",
        "CSP 只是兜底手段，不要把它当成代替净化的唯一防线。",
      ],
    },
    surfaces: {
      title: "容易遗漏的攻击面",
      relatedLabel: "相关场景",
      items: [
        {
          title: "HTML / 属性",
          body: "即使过滤掉 script 标签，onerror、autofocus/onfocus、SVG onload 或属性引号逃逸等绕过方式仍可能存在。",
        },
        {
          title: "URL / 协议",
          body: "对 href、src、action、data 属性，应先规范化 javascript:、data:text/html 和经过编码的协议，再用白名单校验。",
        },
        {
          title: "DOM 操作",
          body: "把 location、hash、postMessage 或本地存储中的值传给 innerHTML、insertAdjacentHTML、eval 等 API 时，代码会直接执行，服务器日志里不会留下任何痕迹。",
        },
        {
          title: "富文本 / Markdown",
          body: "ProseMirror、Markdown、MDX 的存储格式与最终 HTML 不同。应以最终渲染的 HTML 为准做净化。",
        },
        {
          title: "iframe 嵌入",
          body: "只放行标签还不够，还要一并检查 URL 的域名和协议、sandbox、allow 属性以及 referrer 策略。",
        },
        {
          title: "文件 / Blind XSS",
          body: "SVG、HTML 上传和管理员审核页面，是存储型 XSS 延后触发的典型位置。",
        },
      ],
    },
    sanitize: {
      title: "HTML 净化实践指南",
      intro:
        "如果必须允许用户使用 HTML，不要依赖字符串替换或黑名单。应把符合输出上下文的编码和经过充分验证的净化库结合起来使用。",
      items: [
        {
          title: "DOMPurify",
          body: "最常用的净化库，可移除 HTML、SVG、MathML 中可执行的危险内容。只在有意渲染 HTML 的地方使用，例如 dangerouslySetInnerHTML、Markdown/MDX 输出或富文本。",
        },
        {
          title: "Node.js / SSR",
          body: "在服务端使用时需要 DOM 实现。在 Node.js 中请搭配最新版 jsdom，并共用同一份配置做测试，避免客户端与服务端的白名单不一致。",
        },
        {
          title: "记录策略",
          body: "按功能记录允许的标签、属性、URL 协议和域名、iframe sandbox 以及 CSP。如果净化后的 HTML 又被其他渲染器改写，防御可能失效。",
        },
      ],
    },
    stories: {
      title: "想一起讨论的实际问题",
      items: [
        {
          title: "社区编辑器与 iframe 嵌入",
          body: "用 ProseMirror 保存的文章交给另一个渲染器显示后，出现了 XSS 风险，于是接入了 DOMPurify。剩下的问题是嵌入功能：用户想嵌入视频、代码、文档、地图等各种链接时，只靠域名白名单管理 iframe 是否现实？想和大家聊聊。",
        },
        {
          title: "昵称与图标渲染",
          body: "个人资料字段不起眼，很容易被忽略。如果昵称被写进属性值，或图标 URL 经过自定义渲染器，存储型 XSS 就可能扩散到评论、通知和管理员列表。",
        },
      ],
      forumLink: "在论坛讨论",
    },
    defenseLink: "在防御指南中查看修复前后代码和净化库注意事项",
    references: {
      title: "参考资料",
      links: [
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
        {
          label: "Hacker101 CTF write-ups",
          href: "https://github.com/8r0wn13/hacker101_ctf",
        },
        {
          label: "PortSwigger XSS overview",
          href: "https://portswigger.net/web-security/cross-site-scripting",
        },
        {
          label: "PortSwigger XSS cheat sheet",
          href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
        },
        {
          label: "DOMPurify GitHub",
          href: "https://github.com/cure53/DOMPurify",
        },
        {
          label: "DOMPurify npm",
          href: "https://www.npmjs.com/package/dompurify",
        },
        {
          label: "DOMPurify on Node.js",
          href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
        },
        {
          label: "OWASP HTML Sanitization",
          href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
        },
      ],
    },
  },
};
