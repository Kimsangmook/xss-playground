# 폴더 구조

`src/`는 Feature-Sliced Design(FSD) 층으로 나눕니다. 규칙은 `tests/architecture.test.ts`가 검사합니다.

## 층

위층만 아래층을 가져올 수 있습니다.

| 층         | 두는 것                                       | 현재 조각                                                                |
| ---------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| `_app`     | 루트 레이아웃, 전역 스타일, 분석, 사이트맵    | `layouts`, `styles`, `metadata`, `analytics`                             |
| `_pages`   | 주소 하나에 해당하는 화면, 그 화면의 SEO 문구 | `home`, `learn`, `scenario`, `simulator`, `redirected`, `forum`, `embed` |
| `widgets`  | 여러 화면에 놓이는 큰 묶음                    | `navigation` (메뉴, 시나리오 검색 창)                                    |
| `features` | 사용자가 하는 동작                            | `copy-code`, `preview-input`, `xss-simulation`                           |
| `entities` | 이 서비스가 다루는 대상과 그 데이터           | `scenario`, `repository-issue`                                           |
| `shared`   | 어디서나 쓰는 부품과 도구                     | `ui`, `i18n`, `config`, `seo`, `lib`                                     |

`_app`과 `_pages`에 밑줄이 붙은 이유는 Next.js가 `src/app`, `src/pages`를 라우터 폴더로 읽기 때문입니다.

`app/`은 주소만 정합니다. 화면과 메타데이터를 `@/_pages/*`, `@/_app/*`에서 다시 내보내고, 다른 코드는 두지 않습니다.

## 가져오기 규칙

- 다른 조각은 `@/entities/scenario`처럼 조각의 `index.ts`로만 가져옵니다.
- 같은 조각 안에서는 상대 경로를 씁니다.
- 같은 층의 다른 조각은 가져오지 않습니다. 함께 쓸 것은 아래층으로 내립니다.
- 조각 안은 `ui`, `model`, `lib`, `api`, `i18n`으로 나누고 필요한 것만 만듭니다.

## 테스트 코드와 도착 화면

1. `entities/scenario/model/testCodes.ts`가 시나리오마다 복사할 코드를 만듭니다.
2. 사용자가 권한이 있는 개발 환경에 코드를 넣습니다.
3. 코드가 실행되면 `/{locale}/redirected?from={slug}#at={origin}`으로 이동하거나, 그 주소로 가는 링크를 남깁니다. 결과가 갈리는 시나리오는 `&result=worked|blocked`를 붙입니다.
4. 도착 화면이 시나리오, 실행 위치, 결과를 보여 줍니다.

지킬 것:

- 테스트 코드는 쿠키, 저장소 값, 입력값을 읽지 않습니다. 넘기는 값은 시나리오 이름, 실행된 origin, 결과뿐입니다.
- 코드가 넘기는 실행 위치는 서버로 가지 않는 `#` 뒤에 둡니다. 브라우저가 따로 보내는 이전 페이지 주소(Referer)는 막지 않고, 도착 화면이 실행 위치와 비교하는 데 씁니다. 이 점을 화면에도 알립니다.
- 도착 화면에서는 분석과 광고를 켜지 않습니다.
- `from`은 등록된 시나리오만 받고, `at`은 http(s) origin만 받습니다. 둘 다 텍스트로만 표시하고 이동 주소로 쓰지 않습니다.

이동 방식은 세 가지입니다.

| 방식      | 뜻                                                    |
| --------- | ----------------------------------------------------- |
| `move`    | 실행되면 바로 도착 화면으로 이동                      |
| `click`   | 사용자가 눌러야 이동                                  |
| `observe` | 이동하지 않고 제자리에 도착 화면으로 가는 링크를 남김 |

## 시나리오 추가

1. `entities/scenario/model/scenarios.ts`: slug, 분류, sandbox별 동작
2. `entities/scenario/i18n/{slug}.ts`: 네 언어 문구. `i18n/index.ts`에 등록
3. `entities/scenario/model/testCodes.ts`: 복사할 코드와 넣을 자리
4. `entities/scenario/i18n/testGuide.ts`: 실행됐을 때와 막혔을 때의 모습
5. iframe 시나리오면 `_pages/embed/ui/scenarioEmbeds.tsx`에 임베드 화면, 필요하면 `_pages/scenario/ui/labs/`에 상세 화면의 모의 실습

상세 주소, 홈 목록, 사이트맵은 1번 목록에서 자동으로 만들어집니다. 빠진 문구나 코드는 `yarn test`가 알려 줍니다.

## 디자인

- 색, 글자 크기, 간격, 모서리는 `_app/styles/tokens.css`의 변수를 씁니다. 가짜 브라우저나 피싱 화면처럼 일부러 다른 모습을 흉내 내는 곳만 예외입니다.
- 버튼, 카드, 배지, 안내, 코드 상자, 화면 머리는 `shared/ui` 부품을 씁니다.
- 고르는 부품은 쓰임에 맞춥니다. 2~5개 가운데 하나는 `SegmentedControl`, 목록을 거르는 분류는 `ChipGroup`, 바로 거르는 검색은 `SearchField`를 씁니다. 묶음은 Tab 한 번으로 들어와 화살표 키로 옮깁니다.
- 코드는 `CodeBlock`으로 보여 줍니다. 머리줄에 이름과 복사 단추를 두고, 긴 코드는 `maxLines`로 접습니다. `CopyButton`은 세 상태의 폭을 미리 잡아 옆 요소를 밀지 않습니다.
- 움직임은 `--motion-hover`(160ms)와 `--motion-panel`(240ms)만 쓰고, transform과 opacity만 움직입니다. 장식을 위한 움직임은 넣지 않습니다. hover는 `@media (hover: hover)` 안에 둡니다.
- 그림자는 검색 창, 메뉴처럼 내용 위에 뜨는 층에만 씁니다.
- 상태는 색만으로 알리지 않습니다. 체크, 손잡이 위치, 막대 같은 모양을 함께 씁니다.
- 시나리오 검색 창은 `/` 키로 엽니다. 브라우저가 쓰는 Ctrl+K, ⌘K는 가로채지 않습니다.
- PC(1366, 1440, 1920px)를 먼저 맞추고 모바일에서 가로로 넘치지 않는지 확인합니다.

## 다국어

- 여러 화면이 쓰는 문구는 `shared/i18n/{ko,en,ja,zh}.ts`, 한 화면이나 기능만 쓰는 문구는 그 조각의 `i18n/`에 둡니다.
- `tests/i18n.test.ts`가 네 언어의 키, 자리표시자, 번역되지 않은 문장을 검사합니다. 변수나 함수로 조립한 문구 표는 자동으로 읽지 못하므로, 새로 만들면 검사가 실패합니다. 그때 테스트의 목록에 직접 추가합니다.

## 검사

| 명령            | 확인하는 것                                                                  |
| --------------- | ---------------------------------------------------------------------------- |
| `yarn test`     | FSD 규칙, 번역 누락, 테스트 코드와 도착 주소의 안전 조건                     |
| `yarn test:e2e` | 복사한 코드를 별도 로컬 페이지에서 실행해 도착 화면까지 가는 흐름, 주요 주소 |

e2e는 `yarn build` 결과를 띄웁니다. 처음에는 `npx playwright install chromium`이 필요합니다.
