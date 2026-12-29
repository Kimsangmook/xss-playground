# XSS Playground

> **Source-available**, not open-source. The code is public for review and
> contributions, but forking to operate a separate deployment, mirror, or
> commercial service is **not permitted** — see [LICENSE](./LICENSE).
> Issues and PRs are welcome; please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

## Branch / PR policy

- `main` 브랜치는 **보호** 되어 있습니다. 직접 push 는 차단되어 있으며 모든 변경은 PR 을 통해 들어옵니다.
- **PR 머지는 레포 오너(@Kimsangmook) 만 수행** 합니다. 코드 리뷰 결과를 반영한 뒤 오너가 squash merge 합니다.
- PR 본문 형식은 **모네플 study-service-web 의 규칙** 을 그대로 따릅니다.
  - 섹션: `What is this PR? 🔎` / `Changes 🖊️` / `Screenshot 📷` / `Test CheckList ☑`
  - 위 형식은 `.github/pull_request_template.md` 에 그대로 들어 있어서 PR 작성 시 자동 채워집니다.
- 커밋 스타일: 짧은 imperative title (`feat: ...`, `fix: ...`, `docs: ...`).
- 브랜치 이름: `feat/<slug>` / `fix/<slug>` / `docs/<slug>` / `chore/<slug>`.

자세한 흐름과 PR 전 체크리스트는 [CONTRIBUTING.md](./CONTRIBUTING.md) 를 참고하세요.

## Environment variables

Local dev 에서는 프로젝트 루트에 `.env.local` 을 만들어 채우고, Vercel 배포 시에는 Project Settings → Environment Variables 에 같은 키/값을 등록하세요.

| Key                            | 용도                                                             |
| ------------------------------ | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | 배포 도메인. 기본값은 `https://xss-playground.com`, 끝에 / 없이. |
| `NEXT_PUBLIC_AUTHOR_NAME`      | 홈페이지 about 섹션 + JSON-LD 의 author 이름                     |
| `NEXT_PUBLIC_AUTHOR_EMAIL`     | (옵션) about 섹션의 contact 링크                                 |
| `NEXT_PUBLIC_AUTHOR_GITHUB`    | GitHub username (about 섹션 + JSON-LD)                           |
| `NEXT_PUBLIC_GA_ID`            | (옵션) Google Analytics 4 Measurement ID (예: `G-XXXXXXXXXX`)    |
| `NEXT_PUBLIC_ADSENSE_ID`       | (옵션) AdSense Publisher ID (예: `ca-pub-...`)                   |
| `NEXT_PUBLIC_GSC_VERIFICATION` | (옵션) Search Console HTML 태그 인증 값                          |

값이 비어 있으면 해당 기능(GA, AdSense, GSC 메타)은 자동으로 비활성화됩니다.

---

웹 개발자가 XSS의 데이터 흐름과 렌더링 방어를 학습할 수 있는 공개 플레이그라운드입니다. 홈에는 방어 시나리오와 카테고리별 예시가 있으며 카드와 상세 페이지에서 스니펫을 복사할 수 있습니다.

흐름 시뮬레이터에서는 저장형·반사형·DOM 기반 XSS의 데이터 흐름을 단계별로 살펴보고 소스와 예상 결과를 비교할 수 있습니다. 시뮬레이터와 시나리오 상세의 입력 미리보기는 사용자 입력을 텍스트로 표시하며, 입력 코드를 실행하거나 외부 요청을 보내지 않습니다.

> 본인이 권한을 가진 서비스에 대해서만 사용하세요. 타인의 서비스를 대상으로 시도하면 부정접근 / 정보통신망법 위반에 해당할 수 있습니다.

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

아래 표는 각 시나리오가 다루는 방어 지점과 위험이 현실화했을 때의 예상 영향을 정리합니다.

| 카테고리          | 시나리오                               | sandbox 없을 때        |
| ----------------- | -------------------------------------- | ---------------------- |
| HTML Injection    | script 태그 삽입                       | HTML 렌더링 정책 확인  |
| HTML Injection    | 이벤트 핸들러 속성 삽입                | HTML 렌더링 정책 확인  |
| HTML Injection    | SVG / MathML onload payload            | HTML 렌더링 정책 확인  |
| DOM XSS           | DOM innerHTML sink                     | DOM sink 확인          |
| URL / Protocol    | javascript: URL 프로토콜               | URL 속성 검증 확인     |
| Navigation        | top.location 강제 리다이렉트           | 동작 (피싱 직결)       |
| Communication     | postMessage 스푸핑                     | 동작                   |
| Communication     | 숨겨진 form 자동 submit (CSRF-like)    | 동작                   |
| Communication     | sendBeacon / fetch exfiltration        | 동작                   |
| Communication     | img 태그 GET CSRF                      | 동작                   |
| Exfiltration      | 부모 토큰 / 네트워크 탈취 시도         | 부분                   |
| Phishing          | 가짜 로그인 폼                         | 동작                   |
| Phishing          | 풀스크린 오버레이 위장                 | 동작                   |
| Delayed / Chained | 지연 / 자동 실행 페이로드              | 동작                   |
| Delayed / Chained | 체인 공격 (피싱 + 풀스크린 + redirect) | 동작                   |
| Annoyance         | window.open / popup 스팸               | 동작                   |
| Annoyance         | 자동재생 미디어 / 풀스크린             | 부분                   |
| Annoyance         | 알림 권한 요청                         | 동작                   |
| Annoyance         | 클립보드 hijack                        | 동작                   |
| Annoyance         | history.pushState 오염                 | 동작                   |
| Probe             | Same-Origin Policy 실패 확인           | (전부 차단되어야 정상) |
| Probe             | 부모 message 리스너 fingerprinting     | 동작                   |

## 로컬 실행

```bash
yarn setup
yarn dev
# https://local.xss-playground.com
```

`yarn setup` 은 `linkareer-community-client-new` 의 초기 세팅 방식처럼
패키지 설치를 먼저 수행한 뒤, `/etc/hosts` 에 `local.xss-playground.com` 을
등록하고, `mkcert` 로 로컬 HTTPS 인증서를 만든 뒤, Antigravity / VS Code 계열
에디터에 권장 익스텐션(Prettier, ESLint, Sort Imports)을 설치합니다.

HTTP 로만 빠르게 확인해야 할 때는 `yarn dev:http` 를 사용할 수 있습니다. 이
경우에만 Next 기본 포트인 `3000` 을 사용합니다.

## Vercel 배포

저장소를 Vercel 에 import 하면 별도 설정 없이 배포됩니다. 운영 도메인은 `https://xss-playground.com` 입니다.

배포 후 학습 흐름입니다.

1. 흐름 시뮬레이터에서 예시를 선택하고 입력, 저장, 렌더링 단계와 예상 결과를 확인합니다.
2. 시나리오를 열어 관련 방어를 확인합니다. 임베드 시뮬레이션의 버튼은 네트워크 요청, 창 간 메시지, 권한 요청 등의 예상 동작을 모의 로그로 표시합니다.
3. 도착 화면 미리보기를 제공하는 시나리오에서는 링크를 눌러 사이트 내부의 예시 화면을 확인합니다.
4. 격리한 개발 환경에 학습용 데모를 임베드할 때는 복사한 iframe의 기본 샌드박스 설정을 사용합니다.

## 디자인 결정

- `/embed/*`는 시나리오 상세 설명과 별도의 임베드 시뮬레이션을 제공합니다.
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
