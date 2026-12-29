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
    skills: "스킬",
    forum: "포럼",
    github: "GitHub",
    openMenu: "메뉴 열기",
    closeMenu: "메뉴 닫기",
    skipToContent: "본문으로 건너뛰기",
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
    scenariosHeading: "시나리오",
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
