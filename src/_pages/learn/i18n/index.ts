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
          body: "URL, 검색어, 오류 메시지처럼 현재 요청의 입력값이 즉시 응답 HTML 안에 안전하지 않게 반영될 때 발생합니다.",
        },
        {
          title: "저장형 XSS",
          body: "댓글, 프로필, 문서 본문 등 저장된 사용자 입력이 나중에 다른 사용자에게 실행 가능한 콘텐츠로 렌더링될 때 발생합니다.",
        },
        {
          title: "DOM 기반 XSS",
          body: "클라이언트 코드가 location, hash, postMessage처럼 신뢰할 수 없는 값을 innerHTML, eval 같은 위험한 위치에 넣을 때 발생합니다.",
        },
        {
          title: "필터 / CSP 우회",
          body: "이벤트 핸들러, SVG/MathML, javascript: URL, 인코딩, 템플릿 문법이 허술한 차단 목록이나 불완전한 CSP를 우회하는지 확인해야 합니다.",
        },
        {
          title: "계정 권한 악용",
          body: "XSS가 실행되면 사용자의 권한으로 요청을 보내거나 화면을 조작하고, 접근 가능한 데이터와 세션 상태를 악용할 수 있습니다.",
        },
        {
          title: "피싱 / 정보 유출",
          body: "iframe, 오버레이, 알림, 클립보드, postMessage를 이용해 로그인 정보를 입력하도록 속이거나, 볼 수 있는 정보를 외부로 보낼 수 있습니다.",
        },
      ],
    },
    method: {
      title: "테스트 방법",
      steps: [
        "먼저 입력이 어디에 출력되는지 확인합니다. HTML 텍스트, 속성, URL, JavaScript 문자열, CSS, DOM 조작, iframe 중 어디인지에 따라 방법이 달라집니다.",
        "출력 위치에 맞는 테스트 코드를 하나씩 넣고, 실행됐는지와 함께 어떤 정책이 막았는지 기록합니다.",
        "사용자 화면만 보지 말고 관리자 콘솔, 알림, 메일, 로그 뷰어, 미리보기처럼 나중에 열리는 화면도 같은 코드로 확인합니다.",
      ],
      skillLink: "AI 코딩 도구에 이 점검을 맡기는 XSS 점검 스킬",
    },
    byOutput: {
      title: "출력 자리별 방어 점검",
      intro: "입력이 출력되는 자리마다 확인할 동작입니다.",
      categories: {
        encoding: "출력 처리",
        validation: "입력 검증",
        isolation: "격리",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "출력 위치에 맞게 인코딩하고, HTML이 필요한 곳에만 검증된 sanitizer를 사용합니다.",
          examples: [
            {
              category: "encoding",
              title: "저장된 댓글",
              check:
                "댓글 본문을 자동 이스케이프하는 텍스트 슬롯에 출력합니다. 태그처럼 보이는 입력도 문자로 표시되는지 확인하세요.",
            },
            {
              category: "encoding",
              title: "서식 있는 글",
              check:
                "편집기에서 생성한 최종 HTML에 검증된 sanitizer를 적용하고, 허용한 서식만 남는지 확인하세요.",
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
                "메시지의 출처와 데이터 구조를 검증한 뒤, 승인된 데이터만 텍스트로 표시하세요.",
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
                "URL을 파싱한 뒤 정책에서 허용한 프로토콜과 필요한 경우 호스트를 확인하세요.",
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
                "허용된 출처를 사용하고, 콘텐츠에 필요한 권한만 sandbox로 부여하세요.",
            },
          ],
        },
      ],
      commonLabel: "공통",
      common: [
        "DOMPurify를 쓴다면 허용할 태그, 속성, URL 정책을 기능별로 문서화하고 테스트합니다.",
        "CSP는 보조 안전망입니다. HTML sanitize를 대신하는 유일한 방어선으로 쓰지 않습니다.",
      ],
    },
    surfaces: {
      title: "놓치기 쉬운 공격면",
      relatedLabel: "관련 시나리오",
      items: [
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
    },
    sanitize: {
      title: "HTML sanitize 실무 가이드",
      intro:
        "사용자가 HTML을 쓸 수 있어야 한다면 문자열 치환이나 차단 목록에 기대지 마세요. 출력 위치에 맞는 인코딩과 검증된 sanitizer를 함께 써야 합니다.",
      items: [
        {
          title: "DOMPurify",
          body: "HTML, SVG, MathML에서 실행될 수 있는 위험 요소를 제거하는 대표적인 sanitizer입니다. dangerouslySetInnerHTML, Markdown/MDX 렌더러, 서식 있는 글처럼 HTML을 의도적으로 넣는 곳에만 사용하세요.",
        },
        {
          title: "Node.js / SSR",
          body: "서버에서 쓰려면 DOM 구현이 필요합니다. Node.js에서는 최신 jsdom과 함께 쓰고, 클라이언트와 서버의 허용 목록이 달라지지 않도록 정책을 공유해 테스트하세요.",
        },
        {
          title: "정책 문서화",
          body: "허용할 태그, 속성, URL 프로토콜과 호스트, iframe sandbox, CSP를 기능별로 기록하세요. sanitize한 HTML을 다른 렌더러가 다시 바꾸면 방어가 깨질 수 있습니다.",
        },
      ],
    },
    stories: {
      title: "함께 이야기하고 싶은 고민",
      items: [
        {
          title: "커뮤니티 에디터와 iframe 임베드",
          body: "ProseMirror로 저장한 글을 별도 렌더러로 보여 주면서 XSS 위험이 생겨 DOMPurify를 적용했습니다. 남은 문제는 임베드입니다. 영상, 코드, 문서, 지도처럼 사용자가 넣고 싶은 링크가 다양할 때, iframe을 호스트 허용 목록만으로 관리하는 것이 현실적인지 함께 이야기하고 싶습니다.",
        },
        {
          title: "닉네임과 아이콘 렌더링",
          body: "프로필 항목은 작아서 놓치기 쉽습니다. 닉네임이 속성으로 들어가거나 아이콘 URL이 별도 렌더러를 거치면 댓글, 알림, 관리자 목록까지 저장형 XSS가 퍼질 수 있습니다.",
        },
      ],
      forumLink: "포럼에서 이야기하기",
    },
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
        "Based on the Hacker101 CTF XSS Playground categories and PortSwigger Web Security Academy guidance, this project groups the risks you should test into these areas.",
      items: [
        {
          title: "Reflected XSS",
          body: "Request data such as query strings, search terms, or error messages is immediately reflected into HTML without the right output encoding.",
        },
        {
          title: "Stored XSS",
          body: "Saved input such as comments, profiles, or document bodies is later rendered for other users as active content.",
        },
        {
          title: "DOM-based XSS",
          body: "Client-side code reads untrusted values from location, hash, postMessage, or storage and writes them into unsafe sinks like innerHTML or string-based timers.",
        },
        {
          title: "Filter / CSP bypass",
          body: "Event handlers, SVG/MathML, javascript: URLs, encodings, and template syntax can bypass weak blacklists or incomplete CSP rules.",
        },
        {
          title: "Account abuse",
          body: "Once script runs, it can act with the user's privileges, perform requests, manipulate the page, and access data the user can access.",
        },
        {
          title: "Phishing / exfiltration",
          body: "iframes, overlays, notifications, clipboard hooks, and postMessage can trick users into entering secrets or leak observable data out of the page.",
        },
      ],
    },
    method: {
      title: "Testing Method",
      steps: [
        "Identify the output context first: HTML text, attribute, URL, JavaScript string, CSS, DOM sink, or iframe wrapper.",
        "Paste context-specific payloads one by one, and record not only whether they execute but which policy blocks them.",
        "Test delayed surfaces too: admin consoles, notifications, mail, log viewers, previews, and search indexers.",
      ],
      skillLink:
        "Let your AI coding tool run this check with the XSS check skill",
    },
    byOutput: {
      title: "Defense checks by output position",
      intro: "What to verify at each place where input is output.",
      categories: {
        encoding: "Output handling",
        validation: "Input validation",
        isolation: "Isolation",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "Apply output encoding per context, and use a trusted sanitizer only where HTML is truly needed.",
          examples: [
            {
              category: "encoding",
              title: "Stored comments",
              check:
                "Render comment bodies in an auto-escaped text slot. Verify that tag-like text appears literally.",
            },
            {
              category: "encoding",
              title: "Rich-text posts",
              check:
                "Apply a maintained sanitizer to the final HTML from the editor and verify that it preserves only the formatting you allow.",
            },
          ],
        },
        {
          surface: "dom",
          label: "DOM",
          rule: "Replace DOM sinks with structured APIs such as textContent, setAttribute, and createElement.",
          examples: [
            {
              category: "encoding",
              title: "Live search previews",
              check:
                "Display search terms using textContent and verify that input leaves the preview’s element structure intact.",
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
          rule: "Normalize URLs, then validate protocol and host allowlists.",
          examples: [
            {
              category: "validation",
              title: "User-submitted links",
              check:
                "Parse each link, then validate its protocol and any required host against your policy.",
            },
          ],
        },
        {
          surface: "iframe",
          label: "iframe",
          rule: "Allow only necessary iframe hosts and start with a conservative sandbox.",
          examples: [
            {
              category: "isolation",
              title: "Third-party embeds",
              check:
                "Use approved origins and grant only the sandbox permissions the embedded content needs.",
            },
          ],
        },
      ],
      commonLabel: "Everywhere",
      common: [
        "If you use DOMPurify, document and test allowed tags, attributes, and URL policy per product feature.",
        "Use CSP as a safety net, not as the only layer that stands in for sanitization.",
      ],
    },
    surfaces: {
      title: "Commonly Missed Surfaces",
      relatedLabel: "Related scenarios",
      items: [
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
    },
    sanitize: {
      title: "Practical Sanitization",
      intro:
        "If a product feature must accept HTML, do not rely on string replacement or blacklists. Pair context-aware output encoding with a tested sanitizer policy.",
      items: [
        {
          title: "DOMPurify",
          body: "DOMPurify is a widely used sanitizer for stripping executable risk from HTML, SVG, and MathML. Use it only where HTML is intentionally rendered, such as dangerouslySetInnerHTML, Markdown/MDX output, or rich text rendering.",
        },
        {
          title: "Node.js / SSR",
          body: "Server-side sanitization needs a DOM implementation. In Node.js, use DOMPurify with an up-to-date jsdom setup, and test that client and server allowlists do not drift apart.",
        },
        {
          title: "Policy documentation",
          body: "Record allowed tags, attributes, URL protocols/hosts, iframe sandbox, and CSP per feature. If another renderer mutates HTML after sanitization, the protection can be undone.",
        },
      ],
    },
    stories: {
      title: "Real Product Questions To Discuss",
      items: [
        {
          title: "Community editor and iframe embeds",
          body: "A ProseMirror editor saved content to a database, then a separate renderer displayed it. Sanitization with DOMPurify helped, but iframe embeds raised a hard question: when users want many providers, is host allowlisting still the right operational model?",
        },
        {
          title: "Nickname and icon rendering",
          body: "Profile fields look small, but they are reused everywhere. A nickname in an attribute or an icon URL through a custom renderer can spread stored XSS into comments, notifications, and admin lists.",
        },
      ],
      forumLink: "Discuss in the forum",
    },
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
      "PayloadsAllTheThings、OWASP、MDN の資料をもとに、XSS の攻撃面と防御のチェック項目を実務向けに整理しました。",
    tocLabel: "このページの内容",
    threats: {
      title: "XSS の主な脅威",
      intro:
        "Hacker101 CTF と PortSwigger Web Security Academy の XSS 資料を参考に、このプロジェクトで確認するリスクを整理しました。",
      items: [
        {
          title: "反射型 XSS",
          body: "クエリ、検索語、エラーメッセージなど現在のリクエスト由来の値が、安全でない形で HTML に反映されるケースです。",
        },
        {
          title: "蓄積型 XSS",
          body: "コメント、プロフィール、文書本文などの保存された入力が、後からほかのユーザーに実行可能なコンテンツとして表示されるケースです。",
        },
        {
          title: "DOM ベースの XSS",
          body: "クライアントのコードが location、hash、postMessage などの信頼できない値を、innerHTML や eval のような危険な場所に渡すケースです。",
        },
        {
          title: "フィルター / CSP のすり抜け",
          body: "イベントハンドラー、SVG/MathML、javascript: URL、エンコーディング、テンプレート構文が、弱い拒否リストや不完全な CSP をすり抜けないか確認します。",
        },
        {
          title: "アカウント権限の悪用",
          body: "スクリプトが実行されると、ユーザー権限でリクエストを送信し、画面を操作し、ユーザーがアクセスできるデータを悪用できます。",
        },
        {
          title: "フィッシング / 情報の外部送信",
          body: "iframe、オーバーレイ、通知、クリップボード、postMessage により、秘密情報の入力誘導や観測可能な情報の外部送信が起こります。",
        },
      ],
    },
    method: {
      title: "テスト方法",
      steps: [
        "まず、入力がどこに出力されるかを確認します。HTML のテキスト、属性、URL、JavaScript の文字列、CSS、DOM 操作、iframe のどこかによって方法が変わります。",
        "出力位置に合ったテストコードを一つずつ入れ、実行されたかどうかと、どのポリシーが止めたかを記録します。",
        "ユーザー画面だけでなく、管理画面、通知、メール、ログ、プレビューなど後から開く画面も同じコードで確認します。",
      ],
      skillLink:
        "AI コーディングツールにこのチェックを任せる XSS チェックスキル",
    },
    byOutput: {
      title: "出力場所ごとの防御チェック",
      intro: "入力が出力される場所ごとに確認する動作です。",
      categories: {
        encoding: "出力処理",
        validation: "入力検証",
        isolation: "隔離",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "出力位置に合わせてエンコードし、HTML が必要な場所だけで信頼できるサニタイザーを使います。",
          examples: [
            {
              category: "encoding",
              title: "保存されたコメント",
              check:
                "本文を自動エスケープが有効なテキスト欄に表示し、タグに見える文字列がそのまま表示されることを確認します。",
            },
            {
              category: "encoding",
              title: "リッチテキストの投稿",
              check:
                "エディターの最終 HTML を保守されているサニタイザーで処理し、許可した書式だけが残ることを確認します。",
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
              title: "検索語のライブプレビュー",
              check:
                "検索語を textContent で表示し、入力によってプレビュー内の要素構造が変わらないことを確認します。",
            },
            {
              category: "validation",
              title: "別フレームからのメッセージ",
              check:
                "メッセージのオリジンとデータ構造を検証し、受け入れたデータをテキストとして表示します。",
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
                "URL を解析し、プロトコルと必要に応じてホストがポリシーで許可されていることを確認します。",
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
                "許可済みのオリジンを使い、埋め込み先に必要な sandbox 権限だけを付与します。",
            },
          ],
        },
      ],
      commonLabel: "共通",
      common: [
        "DOMPurify を使うなら、許可するタグ、属性、URL ポリシーを機能ごとに文書化してテストします。",
        "CSP は補助の安全網です。サニタイズに代わる唯一の防御にはしません。",
      ],
    },
    surfaces: {
      title: "見落としやすい攻撃面",
      relatedLabel: "関連シナリオ",
      items: [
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
    },
    sanitize: {
      title: "HTML サニタイズの実務ガイド",
      intro:
        "ユーザーに HTML を許可する必要がある場合、文字列の置換や拒否リストに頼らないでください。出力位置に合ったエンコードと、検証済みのサニタイザーを組み合わせます。",
      items: [
        {
          title: "DOMPurify",
          body: "HTML、SVG、MathML から実行される恐れのある要素を取り除く、代表的なサニタイザーです。dangerouslySetInnerHTML、Markdown/MDX の出力、リッチテキストなど、意図して HTML を入れる場所だけで使います。",
        },
        {
          title: "Node.js / SSR",
          body: "サーバー側で使うには DOM の実装が必要です。Node.js では最新の jsdom と組み合わせ、クライアントとサーバーの許可リストがずれないよう、設定を共有してテストします。",
        },
        {
          title: "ポリシーの文書化",
          body: "許可するタグ、属性、URL のプロトコルとホスト、iframe の sandbox、CSP を機能ごとに記録します。サニタイズ後に別のレンダラーが HTML を変えると、防御が崩れることがあります。",
        },
      ],
    },
    stories: {
      title: "一緒に議論したい実際の悩み",
      items: [
        {
          title: "コミュニティのエディターと iframe の埋め込み",
          body: "ProseMirror で保存した記事を別のレンダラーで表示したことで XSS の危険が生まれ、DOMPurify を適用しました。残る課題は埋め込みです。動画、コード、文書、地図など、ユーザーが使いたいリンクが多様なとき、ホストの許可リストだけで iframe を管理し続けられるのかを議論したいと考えています。",
        },
        {
          title: "ニックネームとアイコンの表示",
          body: "プロフィールの項目は小さく、見落としがちです。ニックネームが属性に入ったり、アイコンの URL が独自のレンダラーを通ったりすると、コメント、通知、管理者用の一覧まで蓄積型 XSS が広がることがあります。",
        },
      ],
      forumLink: "フォーラムで話す",
    },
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
      "根据 PayloadsAllTheThings、OWASP 和 MDN 的资料，从实践角度整理 XSS 攻击面与防护检查项。",
    tocLabel: "本页内容",
    threats: {
      title: "XSS 主要威胁",
      intro:
        "参考 Hacker101 CTF 和 PortSwigger Web Security Academy 的 XSS 资料，整理了本项目要测试的风险。",
      items: [
        {
          title: "反射型 XSS",
          body: "查询参数、搜索词、错误消息等当前请求中的数据未经正确输出编码就被立即反射到 HTML 中。",
        },
        {
          title: "存储型 XSS",
          body: "评论、个人资料、文档正文等已保存的输入，之后以可执行内容的形式显示给其他用户。",
        },
        {
          title: "DOM 型 XSS",
          body: "客户端代码把 location、hash、postMessage 等不可信的值写入 innerHTML、eval 等危险位置。",
        },
        {
          title: "绕过过滤器 / CSP",
          body: "事件处理器、SVG/MathML、javascript: URL、编码与模板语法可能绕过薄弱黑名单或不完整 CSP。",
        },
        {
          title: "滥用账号权限",
          body: "脚本一旦执行，就可以以用户权限发起请求、操纵页面，并利用该用户可访问的数据。",
        },
        {
          title: "钓鱼 / 信息泄露",
          body: "攻击者可能利用 iframe、覆盖层、通知、剪贴板和 postMessage 诱骗用户输入登录信息，或把可见信息发送到外部。",
        },
      ],
    },
    method: {
      title: "测试方法",
      steps: [
        "先确认输入输出到哪里。位于 HTML 文本、属性、URL、JavaScript 字符串、CSS、DOM 操作还是 iframe，测试方法各不相同。",
        "逐个放入与输出位置相符的测试代码，记录是否运行，以及由哪条策略拦截。",
        "不要只看用户页面，还要用同样的代码检查管理后台、通知、邮件、日志、预览等稍后打开的页面。",
      ],
      skillLink: "让 AI 编程工具做这项检查的 XSS 检查技能",
    },
    byOutput: {
      title: "按输出位置检查防护",
      intro: "在每个输出输入内容的位置应确认的行为。",
      categories: {
        encoding: "输出处理",
        validation: "输入验证",
        isolation: "隔离",
      },
      groups: [
        {
          surface: "html",
          label: "HTML",
          rule: "按输出位置编码，只在确实需要 HTML 的地方使用可信的净化器。",
          examples: [
            {
              category: "encoding",
              title: "已存储的评论",
              check:
                "在自动转义的文本位置渲染评论正文，确认类似标签的文本会原样显示。",
            },
            {
              category: "encoding",
              title: "富文本帖子",
              check:
                "用持续维护的净化器处理编辑器生成的最终 HTML，确认仅保留允许的格式。",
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
                "通过 textContent 显示搜索词，确认用户输入不会改变预览中的元素结构。",
            },
            {
              category: "validation",
              title: "来自其他框架的消息",
              check: "验证消息来源和数据结构，再将通过验证的数据渲染为文本。",
            },
          ],
        },
        {
          surface: "url",
          label: "URL",
          rule: "URL 先解码并规范化，再用协议和主机允许列表校验。",
          examples: [
            {
              category: "validation",
              title: "用户提交的链接",
              check: "先解析链接，再按策略校验协议和需要限制的主机名。",
            },
          ],
        },
        {
          surface: "iframe",
          label: "iframe",
          rule: "iframe 只允许必要的主机，sandbox 从最严格的设置开始。",
          examples: [
            {
              category: "isolation",
              title: "第三方嵌入内容",
              check: "使用已批准的来源，仅授予嵌入内容所需的 sandbox 权限。",
            },
          ],
        },
      ],
      commonLabel: "通用",
      common: [
        "使用 DOMPurify 时，按功能记录并测试允许的标签、属性和 URL 策略。",
        "CSP 是辅助的安全网，不应成为代替净化的唯一防线。",
      ],
    },
    surfaces: {
      title: "容易遗漏的攻击面",
      relatedLabel: "相关场景",
      items: [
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
    },
    sanitize: {
      title: "HTML 净化实践指南",
      intro:
        "如果必须允许用户使用 HTML，不要依赖字符串替换或黑名单。应同时使用适合输出位置的编码和经过验证的净化器。",
      items: [
        {
          title: "DOMPurify",
          body: "常用的净化器，可移除 HTML、SVG、MathML 中可能被执行的危险内容。只在有意插入 HTML 的位置使用，例如 dangerouslySetInnerHTML、Markdown/MDX 输出或富文本。",
        },
        {
          title: "Node.js / SSR",
          body: "在服务端使用时需要 DOM 实现。在 Node.js 中请与最新的 jsdom 搭配，并共享配置进行测试，避免客户端与服务端的允许列表不一致。",
        },
        {
          title: "记录策略",
          body: "按功能记录允许的标签、属性、URL 协议和主机、iframe sandbox 以及 CSP。如果净化后的 HTML 又被其他渲染器改写，防护可能失效。",
        },
      ],
    },
    stories: {
      title: "想一起讨论的实际问题",
      items: [
        {
          title: "社区编辑器与 iframe 嵌入",
          body: "用 ProseMirror 保存的文章由另一个渲染器显示后，出现了 XSS 风险，因此使用了 DOMPurify。剩下的问题是嵌入功能。当用户想嵌入视频、代码、文档、地图等各种链接时，只靠主机允许列表管理 iframe 是否可行，希望与大家讨论。",
        },
        {
          title: "昵称与图标渲染",
          body: "个人资料字段很小，容易被忽略。如果昵称进入属性，或图标 URL 经过自定义渲染器，存储型 XSS 就可能扩散到评论、通知和管理员列表。",
        },
      ],
      forumLink: "在论坛讨论",
    },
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
