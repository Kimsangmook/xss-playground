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
    examples: "시나리오",
    learn: "학습 노트",
    forum: "포럼",
    github: "GitHub",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
  },
  home: {
    aboutHeading: "만든 사람",
    aboutBody: [
      "프론트엔드 개발자 김상묵입니다. 개발자가 XSS의 데이터 흐름과 렌더링 방어를 함께 살펴볼 수 있도록 이 플레이그라운드를 만들었습니다.",
      "시뮬레이터에서는 공격 코드를 격리된 iframe에서 실제로 실행하고, 출력 위치와 방어를 바꿔 가며 결과를 비교할 수 있습니다.",
    ],
    contact: "문의",
    intentHeading: "프로젝트 의도",
    intentBody: [
      "임베드 시나리오는 버튼을 누르면 예상 동작을 모의 로그로 표시합니다. 일부 시나리오에서는 내부 도착 화면을 직접 열어 예상 결과를 미리 볼 수 있습니다.",
      "복사한 iframe은 시뮬레이션 UI를 구동할 수 있도록 기본 샌드박스에서 스크립트 실행을 허용합니다.",
    ],
    threatsHeading: "XSS 위협 요약",
    threatsIntro:
      "Hacker101 CTF와 PortSwigger Web Security Academy의 XSS 자료를 참고해, 이 프로젝트에서 테스트할 위험을 정리했습니다.",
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
    sanitizationHeading: "HTML sanitize 실무 가이드",
    sanitizationIntro:
      "사용자가 HTML을 쓸 수 있어야 한다면 문자열 치환이나 차단 목록에 기대지 마세요. 출력 위치에 맞는 인코딩과 검증된 sanitizer를 함께 써야 합니다.",
    sanitizationCards: [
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
    sanitizationLinksHeading: "DOMPurify와 HTML sanitize 자료",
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
    howToUseHeading: "사용 방법",
    howToUseSteps: [
      "시뮬레이터에서 예시를 실행하고, 이스케이프나 CSP를 켰을 때 결과가 어떻게 달라지는지 비교합니다.",
      "시나리오를 열어 관련 방어 지점을 확인하고, 임베드 시뮬레이션이 제공되면 버튼으로 모의 로그를 확인합니다.",
      "격리된 개발 환경에 학습용 임베드를 추가할 때는 복사한 iframe의 기본 샌드박스 설정을 사용합니다.",
    ],
    contributingHeading: "기여하기",
    contributingBody: [
      "이 프로젝트는 소스를 공개하지만(source-available), 포크한 코드를 따로 배포하거나 재배포, 상업적으로 이용하는 것은 허용하지 않습니다.",
      "아이디어, 버그 제보, 번역 개선, 새 시나리오 제안을 환영합니다. 먼저 이슈로 논의해 주세요. 승인된 변경은 협업자로 추가된 뒤 이 저장소에 브랜치를 올려 PR을 보내면 됩니다.",
      "라이선스와 기여 정책의 전문은 LICENSE와 CONTRIBUTING.md를 참고해 주세요.",
    ],
    contributingLinks: [
      {
        label: "이슈 등록",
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
    noSandbox: "sandbox 없음",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (가장 엄격)',
    sopBlocks:
      "이 시나리오는 sandbox와 상관없이 Same-Origin Policy가 직접 차단합니다.",
    works: "동작함",
    blocked: "차단됨",
    partial: "부분 동작",
    actions: "실행",
    explanation: "해설",
    embedSnippet: "임베드 코드",
    embeddedBadge: "임베드됨",
    htmlSurfaceTitle: "HTML 출력에서 확인할 것",
    domSurfaceTitle: "DOM 조작에서 확인할 것",
    surfaceDescription:
      "iframe이 아니라 사용자 입력이 HTML이나 DOM으로 출력되는 자리를 검증합니다.",
    copySnippet: "임베드 코드 복사",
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
