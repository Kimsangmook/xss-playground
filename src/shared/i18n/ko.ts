import type { IDictionary } from "./types";

export const ko: IDictionary = {
  site: {
    name: "XSS Playground",
    tagline: "XSS 데이터 흐름과 방어 시나리오",
    description:
      "저장형·반사형·DOM 기반 XSS의 흐름과 렌더링 방어를 모의 시나리오로 학습할 수 있는 공개 플레이그라운드입니다.",
    keywords: [
      "XSS 테스트",
      "iframe 보안",
      "웹 보안",
      "postMessage 검증",
      "CSP",
      "sandbox",
      "DOM XSS",
      "보안 교육",
    ],
  },
  nav: {
    primary: "주 메뉴",
    languages: "언어",
    home: "홈",
    simulator: "시뮬레이터",
    examples: "Examples",
    learn: "학습 노트",
    forum: "포럼",
    github: "GitHub",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
  },
  home: {
    copyReadyLabel: "스니펫",
    openDetails: "상세 설명과 변형 보기",
    aboutHeading: "About",
    aboutBody: [
      "프론트엔드 개발자 김상묵입니다. 개발자가 XSS의 데이터 흐름과 렌더링 방어를 함께 살펴볼 수 있도록 이 플레이그라운드를 만들었습니다.",
      "흐름 시뮬레이터에서는 입력, 저장, 렌더링을 따라가며 텍스트 미리보기와 예상 결과를 비교할 수 있습니다.",
    ],
    contact: "문의",
    intentHeading: "프로젝트 의도",
    intentBody: [
      "임베드 시나리오는 버튼을 누르면 예상 동작을 모의 로그로 표시합니다. 일부 시나리오에서는 내부 도착 화면을 직접 열어 예상 결과를 미리 볼 수 있습니다.",
      "복사한 iframe은 시뮬레이션 UI를 구동할 수 있도록 기본 샌드박스에서 스크립트 실행을 허용합니다.",
    ],
    threatsHeading: "XSS 위협 요약",
    threatsIntro:
      "Hacker101 CTF 의 XSS Playground 분류와 PortSwigger Web Security Academy 의 XSS 가이드를 기준으로, 이 프로젝트에서 테스트할 위험을 다음 축으로 정리했습니다.",
    threats: [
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
        body: "클라이언트 코드가 location, hash, postMessage 같은 신뢰할 수 없는 값을 읽어 innerHTML, eval, setTimeout 문자열 같은 sink 에 넣을 때 발생합니다.",
      },
      {
        title: "필터 / CSP 우회",
        body: "이벤트 핸들러, SVG/MathML, javascript: URL, 인코딩, 템플릿 문법처럼 약한 블랙리스트나 불완전한 CSP 를 우회하는 벡터를 확인해야 합니다.",
      },
      {
        title: "계정 권한 악용",
        body: "XSS 가 실행되면 사용자의 권한으로 요청을 보내거나 화면을 조작하고, 접근 가능한 데이터와 세션 상태를 악용할 수 있습니다.",
      },
      {
        title: "피싱 / 정보 유출",
        body: "iframe, 오버레이, 알림, 클립보드, postMessage 를 이용해 자격증명을 속여 입력받거나 관찰 가능한 정보를 외부로 보낼 수 있습니다.",
      },
    ],
    sanitizationHeading: "Sanitize 실무 가이드",
    sanitizationIntro:
      "HTML 을 사용자 기능으로 허용해야 한다면 단순 문자열 replace 나 블랙리스트가 아니라, 출력 컨텍스트별 인코딩과 검증된 sanitizer 정책을 함께 설계해야 합니다.",
    sanitizationCards: [
      {
        title: "DOMPurify",
        body: "DOMPurify 는 HTML, SVG, MathML 에서 실행 가능한 위험 요소를 제거하는 대표적인 sanitizer 입니다. React 의 dangerouslySetInnerHTML, Markdown/MDX 렌더러, rich text 출력처럼 HTML 을 의도적으로 넣는 지점에만 사용하세요.",
      },
      {
        title: "Node.js / SSR",
        body: "서버에서 sanitize 하려면 DOMPurify 에 DOM 구현이 필요합니다. Node 환경에서는 최신 jsdom 조합을 쓰고, 클라이언트와 서버의 allowlist 가 달라지지 않도록 정책을 공유해 테스트하세요.",
      },
      {
        title: "정책 문서화",
        body: "허용 태그, 속성, URL protocol/host, iframe sandbox, CSP 를 기능 단위로 기록해야 합니다. sanitize 후 다른 렌더러가 HTML 을 다시 변형하면 방어 효과가 깨질 수 있습니다.",
      },
    ],
    sanitizationLinksHeading: "DOMPurify / sanitize 자료",
    sanitizationLinks: [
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
    referencesHeading: "참고 자료",
    references: [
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
        label: "PayloadsAllTheThings XSS",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
    ],
    scenariosHeading: "시나리오",
    scenariosIntro:
      "카테고리를 열면 시나리오 설명과 스니펫을 볼 수 있습니다. 상세 페이지에는 관련 브라우저 동작과 방어 지점이 나와 있습니다.",
    howToUseHeading: "사용 방법",
    howToUseSteps: [
      "흐름 시뮬레이터에서 예시의 입력과 예상 렌더링 결과를 비교합니다.",
      "시나리오를 열어 관련 방어 지점을 확인하고, 임베드 시뮬레이션이 제공되면 버튼으로 모의 로그를 확인합니다.",
      "격리된 개발 환경에 학습용 임베드를 추가할 때는 복사한 iframe의 기본 샌드박스 설정을 사용합니다.",
    ],
    contributingHeading: "기여하기 (Issues / PR)",
    contributingBody: [
      "이 프로젝트는 source-available 라이선스로 운영합니다. 코드는 공개되어 있지만, fork 후 별도 배포·재배포·상업적 이용은 허용되지 않습니다.",
      "아이디어·버그·번역 개선·새 시나리오 제안은 환영합니다. Issue 로 먼저 논의한 뒤, 승인된 변경은 collaborator 로 추가받아 본 레포에 직접 브랜치를 올려 PR 을 보내는 흐름을 권장합니다.",
      "라이선스와 contribution 정책 전문은 LICENSE 와 CONTRIBUTING.md 를 참고해 주세요.",
    ],
    contributingLinks: [
      {
        label: "Issue 등록",
        href: "https://github.com/Kimsangmook/xss-playground/issues/new/choose",
      },
      {
        label: "Pull Request 보기",
        href: "https://github.com/Kimsangmook/xss-playground/pulls",
      },
      {
        label: "CONTRIBUTING.md",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/CONTRIBUTING.md",
      },
      {
        label: "LICENSE",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/LICENSE",
      },
    ],
  },
  scenarioPage: {
    sandboxMatrix: "sandbox 정책별 동작",
    policy: "정책",
    expectedResult: "예상 결과",
    noSandbox: "sandbox 미부착",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (가장 엄격)',
    sopBlocks:
      "이 시나리오는 sandbox 와 별개로 Same-Origin Policy 가 직접 차단합니다.",
    works: "동작함",
    blocked: "차단됨",
    partial: "부분 동작",
    actions: "실행",
    explanation: "해설",
    embedSnippet: "임베드 스니펫",
    embedSnippetDescription:
      "이 코드는 임베드 전용 페이지를 사용합니다. 본인 서비스에 그대로 붙여 넣고 렌더링/차단 여부를 확인하세요.",
    embeddedBadge: "EMBEDDED",
    htmlSurfaceTitle: "HTML payload 테스트",
    domSurfaceTitle: "DOM sink 테스트",
    surfaceDescription:
      "이 시나리오는 iframe sandbox 가 아니라 사용자 입력이 HTML/DOM 으로 렌더링되는 지점을 검증합니다.",
    sandboxPresetLabels: [
      "sandbox 없음 (기본 동작)",
      'sandbox="" (가장 엄격)',
      'sandbox="allow-scripts"',
      'sandbox="allow-scripts allow-same-origin"',
      'sandbox="allow-scripts allow-top-navigation"',
      'sandbox="allow-scripts allow-forms allow-popups"',
    ],
    copySnippet: "스니펫 복사",
    copied: "복사됨!",
    copyFailed: "복사하지 못했습니다",
    unrestrictedSandboxWarning:
      "현재 설정은 sandbox 제한이 없습니다. 동작 확인용이며, 실제 서비스의 기본 정책으로 사용하지 마세요.",
  },
  categories: {
    html: "HTML 삽입",
    dom: "DOM XSS",
    protocol: "URL / 프로토콜",
    context: "컨텍스트 탈출",
    file: "파일 업로드",
    content: "사용자 콘텐츠",
    navigation: "내비게이션",
    communication: "통신",
    exfil: "탈취",
    phishing: "피싱",
    delayed: "지연 / 연속",
    annoyance: "방해",
    probe: "탐색",
  },
};
