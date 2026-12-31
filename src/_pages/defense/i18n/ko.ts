import type { IDefenseI18n } from "./types";

export const ko: IDefenseI18n = {
  seoTitle: "XSS 방어 방법 - 수정 전후 코드와 sanitize 실무 주의점",
  seoDescription:
    "출력 위치별 XSS 방어 방법을 수정 전후 코드로 정리했습니다. DOMPurify 같은 sanitizer를 붙인 뒤 서식이 깨지거나 여전히 실행되는 경우와, 고친 뒤 같은 테스트 코드로 다시 확인하는 방법을 다룹니다.",
  title: "XSS 방어 방법",
  summary:
    "값을 어디에 출력하느냐에 따라 방어 방법이 정해집니다. 출력 위치별 수정 전후 코드와, sanitizer를 붙인 뒤에 생기는 문제를 정리했습니다. 고친 뒤에는 연결된 테스트 코드로 다시 확인하세요.",
  tocLabel: "이 글의 순서",
  labels: {
    before: "수정 전",
    after: "수정 후",
    recheck: "이 테스트 코드로 다시 확인",
  },
  principles: {
    title: "세 가지 원칙",
    intro: "아래 세 가지 중 출력 위치에 맞는 것을 고르면 됩니다.",
    headers: { method: "방법", does: "하는 일", where: "쓰는 곳" },
    rows: [
      {
        method: "이스케이프(인코딩)",
        does: "값을 글자 그대로 보이게 합니다. <code>&lt;</code>가 태그가 아니라 문자로 출력됩니다.",
        where:
          "댓글, 닉네임, 검색어처럼 텍스트로 보여 줄 값. 대부분이 여기에 해당합니다.",
      },
      {
        method: "sanitize",
        does: "HTML은 살리고 실행될 수 있는 부분만 제거합니다.",
        where: "리치 텍스트, Markdown 결과처럼 HTML로 보여 줘야 하는 값.",
      },
      {
        method: "검증",
        does: "허용한 형식이 아니면 받지 않습니다.",
        where: "URL의 프로토콜과 호스트, 색상, 크기처럼 형식이 정해진 값.",
      },
    ],
    notes: [
      "처리는 저장할 때가 아니라 출력할 때 합니다. 같은 값이 HTML, 속성, URL, script 블록에 각각 출력될 수 있고 위치마다 필요한 처리가 다릅니다. 출력할 때 처리하면 과거에 저장된 값과 나중에 실행되는 값도 함께 막습니다.",
      "텍스트로 충분한 값에 sanitizer를 쓰지 마세요. 이스케이프가 더 단순하고 안전합니다.",
    ],
  },
  byOutput: {
    title: "출력 위치별 수정 전후",
    intro:
      "예시는 프레임워크 없이 쓴 JavaScript입니다. 페이지에서 실행되지 않고 글자로만 표시됩니다.",
    items: {
      "html-text": {
        title: "HTML 텍스트",
        body: "문자열을 이어 붙여 HTML을 만들면 값 안의 태그가 그대로 해석됩니다. 요소를 만들고 <code>textContent</code>로 넣으세요.",
      },
      attribute: {
        title: "HTML 속성",
        body: "속성 값은 따옴표를 닫고 빠져나가 <code>onerror</code> 같은 이벤트 핸들러를 붙일 수 있습니다. 문자열 조립 대신 <code>setAttribute</code>를 쓰세요. 닉네임이나 이미지 설명처럼 사소해 보이는 값이 여기에 해당합니다.",
      },
      url: {
        title: "URL",
        body: "<code>href</code>와 <code>src</code>에 들어가는 값은 이스케이프만으로 막을 수 없습니다. <code>javascript:</code> 같은 프로토콜은 문자 그대로도 실행되기 때문입니다. 브라우저의 URL 파서로 파싱한 뒤 허용한 프로토콜만 통과시키세요. 디코딩 규칙을 직접 구현하면 인코딩된 우회를 놓칩니다.",
      },
      "script-block": {
        title: "script 블록",
        body: "<code>JSON.stringify</code>는 따옴표는 처리하지만 <code>&lt;/script&gt;</code>는 그대로 둡니다. 값 안의 <code>&lt;/script&gt;</code>가 블록을 닫으면 그 뒤는 HTML로 해석됩니다. <code>&lt;</code>를 <code>\\u003c</code>로 바꾸세요. JSON-LD도 마찬가지입니다.",
      },
      dom: {
        title: "DOM 조작",
        body: "<code>location</code>, <code>postMessage</code>, 스토리지에서 읽은 값은 서버를 거치지 않으므로 서버 쪽 방어가 적용되지 않습니다. <code>innerHTML</code>, <code>insertAdjacentHTML</code>, <code>document.write</code>에 넘기지 마세요.",
      },
      css: {
        title: "CSS",
        body: "style 문자열에 값을 넣으면 다른 속성이나 <code>url()</code>을 주입할 수 있습니다. 형식을 검증한 값만 속성 하나에 넣으세요.",
      },
    },
  },
  framework: {
    title: "React와 Next.js에서",
    intro:
      "React는 <code>{value}</code>로 넣은 값을 자동으로 이스케이프합니다. 남는 위험은 자동 이스케이프가 적용되지 않는 네 곳입니다.",
    headers: { place: "위치", why: "왜 위험한가", fix: "방어" },
    rows: [
      {
        place: "<code>dangerouslySetInnerHTML</code>",
        why: "문자열이 그대로 HTML이 됩니다.",
        fix: "sanitize한 값만 넘깁니다.",
      },
      {
        place: "<code>href</code>, <code>src</code>",
        why: "React 18까지는 프로토콜을 검증하지 않습니다. React 19는 <code>javascript:</code> URL을 막지만 그 밖의 프로토콜과 호스트는 보지 않습니다.",
        fix: "위의 URL 검증을 거칩니다.",
      },
      {
        place: "script에 넣는 JSON",
        why: "JSON-LD나 초기 데이터를 <code>dangerouslySetInnerHTML</code>로 넣습니다.",
        fix: "<code>&lt;</code>를 <code>\\u003c</code>로 바꿉니다.",
      },
      {
        place: "ref로 하는 DOM 조작",
        why: "<code>ref.current.innerHTML</code>은 React를 거치지 않습니다.",
        fix: "<code>textContent</code>를 쓰거나 state로 렌더링합니다.",
      },
    ],
    notes: [
      "sanitize는 한 컴포넌트에 모아 두세요. <code>dangerouslySetInnerHTML</code>을 쓰는 곳이 그 컴포넌트 하나뿐이면 리뷰와 검색이 쉬워집니다.",
      "Next.js의 Route Handler나 API Route에서 HTML을 문자열로 만들어 응답하면 React의 자동 이스케이프가 적용되지 않습니다. 콜백 페이지와 오류 페이지를 확인하세요.",
      "Vue의 <code>v-html</code>, 서버 템플릿의 이스케이프 끄기 문법(EJS의 <code>&lt;%- %&gt;</code>, Jinja의 <code>|safe</code>)도 <code>dangerouslySetInnerHTML</code>과 같은 자리입니다.",
    ],
  },
  sanitize: {
    title: "sanitize 실무 주의점",
    intro:
      "sanitizer를 붙이는 것으로 끝나지 않습니다. 붙인 뒤에 정상 서식이 깨지거나, 붙였는데도 실행되는 경로가 남는 경우를 정리했습니다. 예시는 DOMPurify 기준입니다.",
    log: {
      title: "적용하기 전에 무엇이 지워지는지 먼저 확인하세요",
      body: "운영 중인 서비스에 sanitizer를 붙이면 위험한 코드만 지워지지 않습니다. 에디터가 쓰는 커스텀 속성, 사용자가 일부러 넣은 정상 서식도 함께 지워져 기존 글이 깨집니다. 기본 허용 목록은 내 서비스의 에디터를 모르기 때문입니다.",
      defaults:
        "DOMPurify 3.5의 기본 설정은 <code>data-</code>로 시작하지 않는 커스텀 속성, 커스텀 태그, 링크의 <code>target</code>, <code>iframe</code>을 지웁니다. <code>style</code>, <code>class</code>, <code>form</code>은 남깁니다.",
      steps: [
        "기존에 저장된 글에 sanitize를 돌려 보고, 결과는 화면에 쓰지 않은 채 지워진 태그와 속성의 이름만 로그로 모읍니다.",
        "모인 이름을 빈도순으로 보고 정상 서식과 위험 요소를 나눕니다.",
        "정상 서식만 허용 목록에 추가하고, 추가한 이유를 함께 적어 둡니다.",
        "적용한 뒤에도 로그를 남겨 새로 지워지는 것이 없는지 봅니다.",
      ],
      codeLabel: "지워진 태그와 속성의 이름 모으기",
      notes: [
        "이미 실행되는 취약점이 확인됐다면 로그를 모으며 기다리지 마세요. 먼저 적용해서 막고, 깨진 서식은 로그를 보고 허용 목록에 되돌립니다.",
        "로그에는 태그와 속성의 이름만 남기세요. 값에는 사용자 글과 공격 문자열이 들어 있습니다.",
        "<code>on</code>으로 시작하는 속성, <code>script</code>, <code>srcdoc</code>은 빈도가 높아도 허용 목록에 넣지 않습니다.",
      ],
    },
    bypass: {
      title: "붙였는데도 실행되는 경우",
      items: {
        reassemble: {
          title: "sanitize한 값을 다시 HTML로 조립한다",
          body: "화면에 넣은 뒤 속성 값을 꺼내 문자열로 이어 붙이면 그 순간 새 HTML이 됩니다. sanitize는 화면에 넣기 직전의 마지막 단계여야 합니다.",
        },
        screens: {
          title: "화면 하나만 sanitize한다",
          body: "같은 글이 읽기 화면, 편집 화면, 미리보기, 관리자 화면에 각각 출력됩니다. 출력하는 곳을 모두 찾아 화면마다 확인하세요.",
        },
        tagName: {
          title: "에디터가 입력값으로 태그 이름이나 속성을 만든다",
          body: "제목 단계 같은 값으로 태그 이름을 조립하면 sanitizer를 거치지 않는 경로가 생깁니다. 태그 이름은 정해 둔 목록에서만 고르게 하세요.",
        },
        finalHtml: {
          title: "저장 형식과 최종 HTML이 다르다",
          body: "에디터 JSON이나 Markdown을 저장 전에 걸러도 렌더러가 만든 HTML은 다릅니다. 최종 HTML을 기준으로 sanitize하세요.",
        },
        notHtml: {
          title: "script 블록과 서버가 직접 만든 응답은 대상이 아니다",
          body: "HTML sanitizer는 script 안의 JSON이나 문자열로 만든 콜백 페이지를 보호하지 않습니다. 위의 script 블록 처리를 따로 적용하세요.",
        },
        iframe: {
          title: "iframe을 허용하면서 주소를 제한하지 않는다",
          body: "임베드를 위해 iframe 태그를 열었다면 <code>src</code>의 호스트를 허용 목록으로 검증하고 <code>sandbox</code>를 붙이세요. <code>srcdoc</code>은 허용하지 않습니다.",
        },
        nonScript: {
          title: "스크립트가 아닌 것은 남는다",
          body: "<code>style</code>, <code>class</code>, <code>form</code>은 기본 설정에서 남아 화면 덮기나 가짜 입력 폼에 쓰일 수 있습니다. 사용자 콘텐츠에 필요 없다면 금지 목록에 넣으세요.",
        },
      },
    },
    ops: {
      title: "운영하면서 생기는 문제",
      items: [
        {
          title: "서버와 브라우저의 결과가 다르다",
          body: "서버 렌더링에서는 jsdom 위에서 동작하므로 설정이나 버전이 다르면 결과가 달라집니다. 설정을 한 파일에서 공유하고 같은 입력으로 양쪽을 테스트하세요.",
        },
        {
          title: "허용 목록이 계속 넓어진다",
          body: "기능 요청마다 태그와 속성을 추가하다 보면 왜 열었는지 아무도 모르게 됩니다. 항목마다 이유를 적고, 기대하는 출력을 테스트로 고정하세요.",
        },
        {
          title: "버전이 오래되면 우회가 남는다",
          body: "브라우저 파서의 차이를 이용한 우회는 sanitizer 버전이 올라가며 막힙니다. sanitizer 업데이트를 보안 작업으로 다루세요.",
        },
        {
          title: "링크의 target이 지워진다",
          body: '새 탭 링크가 필요하면 <code>target</code>을 허용하고, 훅에서 <code>rel="noopener noreferrer"</code>를 함께 붙이세요.',
        },
      ],
      linkCodeLabel: "target을 허용하고 rel 붙이기",
    },
  },
  isolation: {
    title: "임베드와 사용자 파일 격리",
    intro:
      "외부 페이지를 iframe으로 넣거나 사용자가 올린 파일을 보여 줄 때는 인코딩으로 막을 수 없습니다. 실행은 되더라도 내 서비스에 닿지 못하게 격리합니다.",
    items: [
      {
        title: "호스트 허용 목록",
        body: "iframe으로 열 수 있는 호스트를 정해 두세요. 임의의 주소를 허용하면 피싱 화면, 강제 이동, 외부 전송이 모두 가능해집니다.",
      },
      {
        title: "sandbox는 가장 엄격한 값에서 시작",
        body: "<code>sandbox</code>에 필요한 권한만 하나씩 추가하세요. <code>allow-top-navigation</code>, <code>allow-popups</code>, <code>allow-forms</code>, <code>allow-downloads</code>는 신뢰하는 호스트가 아니면 주지 않습니다. 같은 origin의 콘텐츠에 <code>allow-scripts</code>와 <code>allow-same-origin</code>을 함께 주면 sandbox가 무력화됩니다.",
      },
      {
        title: "권한 위임 최소화",
        body: "<code>allow</code> 속성으로 전체 화면, 자동 재생, 클립보드 같은 권한을 넘기지 마세요. 임베드의 크기는 부모 페이지가 고정하고 외부 콘텐츠라는 표시를 둡니다.",
      },
      {
        title: "사용자 파일은 다른 origin에서",
        body: "업로드된 파일은 쿠키가 없는 별도 도메인에서 제공하세요. 응답에 <code>Content-Security-Policy: sandbox</code>를 붙이고 Content-Type은 서버가 검증한 값으로 지정합니다.",
      },
    ],
    message: {
      title: "postMessage를 받는 쪽",
      items: [
        "<code>event.origin</code>이 허용한 origin과 정확히 같은지 비교하세요. <code>endsWith</code> 같은 부분 일치는 우회됩니다.",
        "미리 정한 type과 구조의 메시지만 처리하고, 내용을 HTML로 출력하거나 메시지에 담긴 URL로 이동하지 마세요.",
        '보낼 때는 <code>targetOrigin</code>에 <code>"*"</code> 대신 수신 측 origin을 지정하세요. 토큰은 메시지로 넘기지 않는 것이 가장 안전합니다.',
      ],
    },
  },
  myths: {
    title: "흔한 오해",
    headers: { myth: "오해", fact: "실제" },
    rows: [
      {
        myth: "React나 Vue를 쓰면 안전하다",
        fact: "자동 이스케이프는 텍스트 바인딩에만 적용됩니다. <code>dangerouslySetInnerHTML</code>, <code>v-html</code>, URL 속성, 직접 하는 DOM 조작은 그대로 남습니다.",
      },
      {
        myth: "입력할 때 걸러내면 된다",
        fact: "같은 값이 HTML, 속성, URL, script에 각각 출력되고 위치마다 위험한 문자가 다릅니다. 나중에 추가된 화면과 과거 데이터도 막지 못합니다.",
      },
      {
        myth: "script 태그만 지우면 된다",
        fact: "이벤트 핸들러 속성, <code>javascript:</code> URL, SVG로도 실행됩니다. 금지 목록이 아니라 허용 목록으로 관리해야 합니다.",
      },
      {
        myth: "sanitizer를 붙였으니 끝났다",
        fact: "위의 실무 주의점처럼 sanitizer를 거치지 않는 경로가 남습니다.",
      },
      {
        myth: "CSP가 있으면 된다",
        fact: "CSP는 놓친 경로의 피해를 줄이는 보조 수단입니다. <code>'unsafe-inline'</code>이 들어 있으면 인라인 스크립트를 막지 못합니다.",
      },
    ],
  },
  extra: {
    title: "보조 방어",
    intro:
      "출력 처리에서 놓친 경로가 있어도 피해를 줄이는 설정입니다. 출력 처리를 대신하지는 않습니다.",
    items: [
      {
        title: "CSP",
        body: "nonce 기반 <code>script-src</code>를 쓰면 주입된 인라인 스크립트와 이벤트 핸들러가 실행되지 않습니다. <code>img-src</code>로 이미지 호스트를 제한하면 img 태그로 임의의 주소에 요청을 보내는 것도 막습니다.",
      },
      {
        title: "Trusted Types",
        body: "CSP에 <code>require-trusted-types-for 'script'</code>를 넣으면 문자열을 <code>innerHTML</code> 같은 sink에 그대로 넘길 때 예외가 발생해, 놓친 경로를 개발 중에 찾을 수 있습니다. 적용 전에 브라우저 지원 범위를 확인하세요.",
      },
      {
        title: "쿠키",
        body: "세션 쿠키에 <code>HttpOnly</code>를 붙이면 스크립트가 읽을 수 없습니다. <code>SameSite=Lax</code> 이상이면 다른 사이트가 보낸 POST나 이미지 요청에 쿠키가 실리지 않습니다. 상태를 바꾸는 요청은 GET으로 받지 마세요.",
      },
    ],
    codeLabel: "응답 헤더 예시",
  },
  verify: {
    title: "고친 뒤 확인",
    intro: "고쳤다고 판단하기 전에 같은 테스트 코드로 다시 확인하세요.",
    steps: [
      "각 항목에 연결된 시나리오에서 테스트 코드를 복사합니다.",
      "권한이 있는 개발 환경에서, 고치기 전에 실행됐던 위치에 다시 넣습니다.",
      "확인 페이지로 이동하지 않으면 그 경로는 막힌 것입니다. 같은 값이 출력되는 다른 화면에서도 반복합니다.",
    ],
    checkLink: "내 서비스에 있는 기능을 골라 점검하기",
    skillLink: "AI 코딩 도구로 코드 전체 점검하기",
    learnLink: "공격면과 위협은 학습 노트에서 보기",
  },
};
