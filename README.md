# XSS Playground

[XSS Playground](https://xss-playground.com/ko)는 XSS를 안전하게 테스트하는 사이트와, AI 코딩 도구로 내 코드의 XSS를 점검하는 스킬을 함께 제공합니다.

[XSS Playground](https://xss-playground.com/en) is a safe XSS test site with copyable test codes and a sandboxed simulator, plus an XSS check skill and plugin for Claude Code, Codex, and other AI coding tools.

- [XSS 테스트 시나리오](https://xss-playground.com/ko#scenarios) / [Scenarios](https://xss-playground.com/en#scenarios)
- [내 서비스 XSS 점검](https://xss-playground.com/ko/check) / [Check your site](https://xss-playground.com/en/check)
- [XSS 시뮬레이터](https://xss-playground.com/ko/simulator) / [Simulator](https://xss-playground.com/en/simulator)
- [XSS 점검 스킬과 플러그인](https://xss-playground.com/ko/skills) / [XSS check skill and plugin](https://xss-playground.com/en/skills)

## XSS 점검 스킬과 플러그인 / XSS check skill and plugin

AI 코딩 도구가 내 코드의 XSS를 점검하고, 찾은 곳마다 테스트 코드와 막는 법을 보고하게 합니다. 점검에서 나온 테스트 코드는 이 사이트의 도착 화면으로 이어집니다. 원본은 [skills/](skills/README.md)에 있고, 이 폴더만 MIT 라이선스입니다.

It has your AI coding tool check your code for XSS and report a test code and a fix for each finding. The source is in [skills/](skills/README.md); only that folder is MIT-licensed.

Claude Code:

```text
/plugin install xss-playground --marketplace kimsangmook/xss-playground
```

Codex:

```bash
codex plugin marketplace add kimsangmook/xss-playground
codex plugin add xss-playground@xss-playground
```

claude.ai와 다른 도구의 설치 방법은 [스킬 화면](https://xss-playground.com/ko/skills)에 있습니다. For claude.ai and other tools, see the [skills page](https://xss-playground.com/en/skills).

## 사이트 사용법

웹 개발자가 XSS를 배우고, 자기 프로젝트에서 직접 확인해 보는 공개 플레이그라운드입니다.

1. 시나리오를 고르고 테스트 코드를 복사합니다.
2. 권한이 있는 개발 환경의 입력란이나 출력 위치에 넣습니다.
3. 코드가 실행되면 XSS Playground의 도착 화면이 열리고, 어떤 시나리오가 어디서 실행됐는지 보여 줍니다. 이동하지 않는 시나리오는 도착 화면으로 가는 링크를 제자리에 남깁니다.
4. 시나리오의 방어 방법을 적용하고 같은 코드로 다시 확인합니다.

테스트 코드는 쿠키, 저장소 값, 입력값을 읽지 않습니다. 넘기는 값은 시나리오 이름, 실행된 사이트의 주소(origin), 결과뿐이고, 주소는 `#` 뒤에 두어 서버로 보내지 않습니다.

시뮬레이터에서는 script 태그, onerror, 속성 탈출, `javascript:` 링크, innerHTML, postMessage 같은 공격 코드를 저장형, 반사형, DOM 경로로 넣어 실제로 실행해 볼 수 있습니다. 실행은 origin이 없는 두 겹의 sandbox iframe 안에서만 하고, 쿠키와 토큰은 가짜 값이며, 외부 요청과 이동은 CSP로 막습니다. 상세 화면의 모의 실습은 입력을 텍스트로만 표시하며 코드를 실행하지 않습니다.

> 본인이 권한을 가진 서비스에 대해서만 사용하세요. 타인의 서비스를 대상으로 시도하면 부정접근 / 정보통신망법 위반에 해당할 수 있습니다.

> **Source-available**, not open-source. The code is public for review and
> contributions, but forking to operate a separate deployment, mirror, or
> commercial service is **not permitted** — see [LICENSE](./LICENSE).
> Issues and PRs are welcome; please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

## XSS 위협 요약

Hacker101 CTF 의 XSS Playground write-up 은 반사형, 저장형, DOM 기반, CSP 우회, 정보 유출형 XSS 를 주요 연습 축으로 제시합니다. PortSwigger Web Security Academy 는 XSS 를 크게 reflected / stored / DOM-based 로 설명하고, 치트시트에서는 이벤트 핸들러, 태그, 프로토콜, 인코딩, 템플릿, CSP 우회 같은 페이로드 표면을 폭넓게 정리합니다.

이 프로젝트는 위 자료를 다음 테스트 축으로 압축합니다.

| 위협             | 확인할 것                                                                                                                 |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 반사형 XSS       | URL, 검색어, 오류 메시지 같은 현재 요청 입력이 응답 HTML 에 안전하지 않게 반영되는지 확인                                 |
| 저장형 XSS       | 댓글, 프로필, 문서 본문처럼 저장된 사용자 입력이 다른 사용자에게 실행 가능한 콘텐츠로 렌더링되는지 확인                   |
| DOM 기반 XSS     | `location`, `hash`, `postMessage`, storage 값이 `innerHTML`, 문자열 기반 timer/eval 같은 sink 로 들어가는지 확인          |
| 필터 / CSP 우회  | 이벤트 핸들러, SVG/MathML, `javascript:` URL, 인코딩, 템플릿 문법이 약한 필터나 불완전한 CSP 를 우회하는지 확인           |
| 계정 권한 악용   | XSS 가 사용자의 권한으로 요청을 보내거나 화면을 조작하고 접근 가능한 데이터를 악용할 수 있는지 확인                       |
| 피싱 / 정보 유출 | iframe, 오버레이, 알림, 클립보드, `postMessage`, `sendBeacon` 으로 사용자 기만 또는 관찰 가능한 정보 유출이 가능한지 확인 |

## 시나리오 목록

모두 31개입니다. "확인 방식"은 기본 테스트 코드가 실행됐을 때 일어나는 일이고, "sandbox 없을 때"는 브라우저에서 예상되는 결과입니다.

| 분류           | 시나리오                                                                                              | 확인 방식   | sandbox 없을 때 |
| -------------- | ----------------------------------------------------------------------------------------------------- | ----------- | --------------- |
| HTML 삽입      | [script 태그 삽입](https://xss-playground.com/ko/scenarios/script-tag-injection)                      | 바로 이동   | 동작            |
| HTML 삽입      | [이벤트 핸들러 속성 삽입](https://xss-playground.com/ko/scenarios/event-handler-attribute)            | 바로 이동   | 동작            |
| URL / 프로토콜 | [javascript: URL 프로토콜](https://xss-playground.com/ko/scenarios/javascript-url)                    | 눌러서 이동 | 동작            |
| HTML 삽입      | [SVG / MathML 이벤트 속성](https://xss-playground.com/ko/scenarios/svg-onload)                        | 바로 이동   | 동작            |
| DOM XSS        | [innerHTML로 넣는 DOM XSS](https://xss-playground.com/ko/scenarios/dom-innerhtml-sink)                | 바로 이동   | 동작            |
| 컨텍스트 탈출  | [JavaScript 문자열 컨텍스트 탈출](https://xss-playground.com/ko/scenarios/js-context-breakout)        | 바로 이동   | 동작            |
| 컨텍스트 탈출  | [CSS / style 컨텍스트 삽입](https://xss-playground.com/ko/scenarios/css-context-injection)            | 바로 이동   | 일부 동작       |
| URL / 프로토콜 | [인코딩된 javascript: 프로토콜 우회](https://xss-playground.com/ko/scenarios/encoded-protocol-bypass) | 눌러서 이동 | 동작            |
| URL / 프로토콜 | [data: URL로 만든 문서](https://xss-playground.com/ko/scenarios/data-url-wrapper)                     | 눌러서 이동 | 동작            |
| 사용자 콘텐츠  | [Markdown 링크 XSS](https://xss-playground.com/ko/scenarios/markdown-link-xss)                        | 눌러서 이동 | 동작            |
| 파일 업로드    | [파일 업로드 미리보기 XSS](https://xss-playground.com/ko/scenarios/file-upload-preview-xss)           | 바로 이동   | 동작            |
| 사용자 콘텐츠  | [프로필 닉네임 / 아이콘 렌더링 XSS](https://xss-playground.com/ko/scenarios/profile-rendering-xss)    | 바로 이동   | 동작            |
| 지연 / 연속    | [나중에 실행되는 Blind XSS](https://xss-playground.com/ko/scenarios/blind-xss-workflow)               | 링크를 남김 | 동작            |
| 내비게이션     | [top.location 강제 리다이렉트](https://xss-playground.com/ko/scenarios/top-redirect)                  | 바로 이동   | 동작            |
| 통신           | [postMessage 스푸핑](https://xss-playground.com/ko/scenarios/post-message)                            | 링크를 남김 | 동작            |
| 피싱           | [가짜 로그인 폼 (피싱)](https://xss-playground.com/ko/scenarios/phishing-form)                        | 눌러서 이동 | 동작            |
| 방해           | [자동 다운로드](https://xss-playground.com/ko/scenarios/auto-download)                                | 링크를 남김 | 동작            |
| 방해           | [팝업 남발 (window.open)](https://xss-playground.com/ko/scenarios/popup-spam)                         | 눌러서 이동 | 동작            |
| 방해           | [미디어 자동 재생 / 자동 전체 화면](https://xss-playground.com/ko/scenarios/autoplay-media)           | 링크를 남김 | 일부 동작       |
| 방해           | [알림 권한 요청 악용](https://xss-playground.com/ko/scenarios/notification-permission)                | 링크를 남김 | 일부 동작       |
| 방해           | [클립보드 바꿔치기](https://xss-playground.com/ko/scenarios/clipboard-hijack)                         | 링크를 남김 | 동작            |
| 피싱           | [전체 화면을 덮는 가짜 화면](https://xss-playground.com/ko/scenarios/fullscreen-overlay)              | 눌러서 이동 | 동작            |
| 방해           | [뒤로가기 기록 오염 (pushState)](https://xss-playground.com/ko/scenarios/history-pollution)           | 링크를 남김 | 동작            |
| 탐색           | [Same-Origin Policy 확인 (막혀야 정상)](https://xss-playground.com/ko/scenarios/sop-probe)            | 링크를 남김 | 차단            |
| 통신           | [숨긴 폼 자동 제출 (CSRF와 유사)](https://xss-playground.com/ko/scenarios/form-auto-submit)           | 바로 이동   | 동작            |
| 통신           | [sendBeacon / fetch로 외부 전송](https://xss-playground.com/ko/scenarios/beacon-exfil)                | 링크를 남김 | 동작            |
| 통신           | [이미지 태그로 보내는 GET CSRF](https://xss-playground.com/ko/scenarios/csrf-image)                   | 링크를 남김 | 동작            |
| 탈취           | [부모의 토큰과 네트워크 요청 접근](https://xss-playground.com/ko/scenarios/token-exfil)               | 링크를 남김 | 일부 동작       |
| 탐색           | [부모의 메시지 리스너 찾기](https://xss-playground.com/ko/scenarios/parent-message-listener-probe)    | 링크를 남김 | 동작            |
| 지연 / 연속    | [시간이 지난 뒤 실행되는 코드](https://xss-playground.com/ko/scenarios/delayed-attack)                | 바로 이동   | 동작            |
| 지연 / 연속    | [연속 공격 (피싱 + 전체 화면 + 리다이렉트)](https://xss-playground.com/ko/scenarios/chained-attack)   | 눌러서 이동 | 동작            |

## 로컬 실행

```bash
yarn setup
yarn dev
# https://local.xss-playground.com
```

`yarn setup` 은 패키지를 설치한 뒤, `/etc/hosts` 에 `local.xss-playground.com` 을
등록하고, `mkcert` 로 로컬 HTTPS 인증서를 만든 뒤, Antigravity / VS Code 계열
에디터에 권장 익스텐션(Prettier, ESLint, Sort Imports)을 설치합니다.

HTTP 로만 빠르게 확인해야 할 때는 `yarn dev:http` 를 사용할 수 있습니다. 이
경우에만 Next 기본 포트인 `3000` 을 사용합니다.

## 검사

```bash
yarn lint
yarn format:check
yarn typecheck
yarn test
yarn build
yarn test:e2e # 빌드 결과를 실제 브라우저로 확인. 처음에는 npx playwright install chromium
```

폴더 구조와 시나리오 추가 방법은 [docs/architecture.md](docs/architecture.md)에 있습니다.

## Branch / PR policy

- `main` 브랜치는 **보호** 되어 있습니다. 직접 push 는 차단되어 있으며 모든 변경은 PR 을 통해 들어옵니다.
- **PR 머지는 레포 오너(@Kimsangmook) 만 수행** 합니다. 코드 리뷰 결과를 반영한 뒤 오너가 squash merge 합니다.
- PR 본문은 다음 형식을 따릅니다.
  - 섹션: `What is this PR? 🔎` / `Changes 🖊️` / `Screenshot 📷` / `Test CheckList ☑`
  - 위 형식은 `.github/pull_request_template.md` 에 그대로 들어 있어서 PR 작성 시 자동 채워집니다.
- 커밋 스타일: 짧은 imperative title (`feat: ...`, `fix: ...`, `docs: ...`).
- 브랜치 이름: `feat/<slug>` / `fix/<slug>` / `docs/<slug>` / `chore/<slug>`.

자세한 흐름과 PR 전 체크리스트는 [CONTRIBUTING.md](./CONTRIBUTING.md) 를 참고하세요.

## Environment variables

Local dev 에서는 프로젝트 루트에 `.env.local` 을 만들어 채우고, Vercel 배포 시에는 Project Settings → Environment Variables 에 같은 키/값을 등록하세요.

| Key                            | 용도                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | 배포 도메인. 기본값은 `https://xss-playground.com`, 끝에 / 없이.                            |
| `NEXT_PUBLIC_AUTHOR_NAME`      | 홈페이지 about 섹션 + JSON-LD 의 author 이름                                                |
| `NEXT_PUBLIC_AUTHOR_EMAIL`     | (옵션) about 섹션의 contact 링크                                                            |
| `NEXT_PUBLIC_AUTHOR_GITHUB`    | GitHub username (about 섹션 + JSON-LD)                                                      |
| `NEXT_PUBLIC_GA_ID`            | (옵션) Google Analytics 4 Measurement ID (예: `G-XXXXXXXXXX`)                               |
| `NEXT_PUBLIC_ADSENSE_ID`       | (옵션) AdSense Publisher ID. 비워 두면 심사 승인 뒤 Vercel 운영 배포에서만 기본값을 씁니다. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | (옵션) Search Console HTML 태그 인증 값                                                     |

값이 비어 있으면 해당 기능(GA, AdSense, GSC 메타)은 자동으로 비활성화됩니다.

## Vercel 배포

저장소를 Vercel 에 import 하면 별도 설정 없이 배포됩니다. 운영 도메인은 `https://xss-playground.com` 입니다.

## 디자인 결정

- `/embed/*`는 iframe에 넣어 볼 수 있는 임베드 시뮬레이션입니다. HTML과 DOM 시나리오는 상세 화면의 테스트 코드로 안내합니다.
- 복사한 iframe에는 시뮬레이션 UI를 구동하는 `sandbox="allow-scripts"`와 `referrerpolicy="no-referrer"`가 기본 적용됩니다.
- `next.config.js`는 `/embed/*`를 다른 사이트에 삽입할 수 있도록 허용합니다.

## 권장 방어 체크리스트

1. iframe 을 허용해야 한다면 `sandbox` 속성을 기본 부착하고 필요한 권한만 최소로 엽니다.
2. iframe, img, script, link 등의 외부 URL 은 신뢰 도메인 allowlist 로 제한합니다.
3. 부모 측 `window.addEventListener("message", ...)` 핸들러의 `event.origin` 검증 일괄 확인
4. CSP `default-src`, `script-src`, `frame-src`, `img-src`, `connect-src` 도입 검토
5. 사용자 입력은 출력 컨텍스트별로 HTML / URL / JavaScript / CSS 인코딩을 적용하고, 저장형 콘텐츠는 렌더링 전에 별도 검증합니다.

## 참고 자료

후속 개선 범위와 우선순위는 [다음 작업](NEXT_STEPS.md)에 정리했습니다.

- [8r0wn13/hacker101_ctf](https://github.com/8r0wn13/hacker101_ctf)
- [PortSwigger: Cross-site scripting](https://portswigger.net/web-security/cross-site-scripting)
- [PortSwigger: XSS cheat sheet](https://portswigger.net/web-security/cross-site-scripting/cheat-sheet)
