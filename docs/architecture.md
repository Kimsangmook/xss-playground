# 폴더 구조

`src/`는 Feature-Sliced Design(FSD) 층으로 나눕니다. 규칙은 `tests/architecture.test.ts`가 검사합니다.

## 층

위층만 아래층을 가져올 수 있습니다.

| 층         | 두는 것                                       | 현재 조각                                                                                                         |
| ---------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `_app`     | 루트 레이아웃, 전역 스타일, 분석, 사이트맵    | `layouts`, `styles`, `metadata`, `analytics`                                                                      |
| `_pages`   | 주소 하나에 해당하는 화면, 그 화면의 SEO 문구 | `home`, `check`, `defense`, `learn`, `skills`, `scenario`, `simulator`, `redirected`, `forum`, `privacy`, `embed` |
| `widgets`  | 여러 화면에 놓이는 큰 묶음                    | `navigation` (메뉴, 시나리오 검색 창), `footer`                                                                   |
| `features` | 사용자가 하는 동작                            | `copy-code`, `open-simulator`, `preview-input`, `xss-simulation`                                                  |
| `entities` | 이 서비스가 다루는 대상과 그 데이터           | `scenario`, `repository-issue`                                                                                    |
| `shared`   | 어디서나 쓰는 부품과 도구                     | `ui`, `i18n`, `config`, `seo`, `lib`                                                                              |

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

## 점검 화면

`/{locale}/check`는 서비스에 있는 기능(댓글, 검색, 링크 입력칸 등)을 고르면 그 자리에 맞는 테스트 코드를 주고, 표시한 결과로 막는 법과 AI 도구에 붙여 넣을 요청을 만듭니다.

- 기능과 시나리오의 짝은 `_pages/check/model/checks.ts`에 있습니다. 코드는 새로 쓰지 않고 `createTestCode`가 만든 것을 씁니다. 저장되는 자리가 많아 "링크만 남기기"를 먼저 고릅니다.
- 표시한 결과는 화면의 상태로만 둡니다. 저장하거나 GA로 보내지 않습니다.
- 실행되지 않았다고 안전하다고 적지 않습니다. 넣어 본 자리에서만 확인한 결과라고 알립니다.

## 방어 방법 화면

`/{locale}/defense`는 출력 위치별 수정 전후 코드와 sanitize 실무 주의점을 담은 한 편의 글입니다.

- 구역의 id는 `entities/scenario/model/defenseTopics.ts`의 `TDefenseTopic`과 같습니다. 시나리오 상세의 방어 방법은 `/defense#{구역}`으로 보내고, 방어 방법 화면은 구역마다 "이 테스트 코드로 다시 확인"으로 시나리오를 잇습니다. 두 방향 모두 이 표 하나에서 나옵니다.
- 시나리오를 추가하면 이 표에 구역을 하나 정합니다. 빠지면 `yarn test`가 알려 줍니다.
- 코드 예시는 `_pages/defense/model/samples.ts`에 두고 글자로만 보여 줍니다. 이 화면에서 실행하지 않습니다. 네 언어가 같은 코드를 쓰므로 주석을 넣지 않습니다.
- sanitizer나 프레임워크의 동작을 적을 때는 실제로 돌려 보거나 공식 문서로 확인하고, 확인한 버전을 문구에 적습니다(지금은 DOMPurify 3.5, React 19).
- 문구는 언어마다 파일을 나눠 `tests/i18n.test.ts`의 `ASSEMBLED`로 검사합니다.

## 시나리오 추가

1. `entities/scenario/model/scenarios.ts`: slug, 분류, sandbox별 동작
2. `entities/scenario/i18n/{slug}.ts`: 네 언어 문구. `i18n/index.ts`에 등록
3. `entities/scenario/model/testCodes.ts`: 복사할 코드와 넣을 자리
4. `entities/scenario/i18n/testGuide.ts`: 실행됐을 때와 막혔을 때의 모습
5. iframe 시나리오면 `_pages/embed/ui/scenarioEmbeds.tsx`에 임베드 화면, 필요하면 `_pages/scenario/ui/labs/`에 상세 화면의 모의 실습
6. `entities/scenario/model/defenseTopics.ts`: 방어 방법 화면에서 이어질 구역

상세 주소, 홈 목록, 사이트맵은 1번 목록에서 자동으로 만들어집니다. 빠진 문구나 코드는 `yarn test`가 알려 줍니다.

## 코드 편집기

코드를 보여 주거나 적는 칸은 `shared/ui`의 부품으로 VS Code처럼 맞춥니다.

- 읽기 전용: `CodeBlock`에 `editor`를 줍니다. 칸을 가득 채우거나 일부를 강조할 때는 `CodeView`를 씁니다. 줄 번호는 CSS로만 그려 복사한 코드에 섞이지 않습니다.
- 입력: `CodeEditor`와 `EditorBar`를 함께 씁니다. CodeMirror는 칸이 화면에 보일 때 불러오고, 그 전이나 못 불러왔을 때는 textarea로 동작합니다.
- 적은 글자를 고치지 않습니다. 태그 자동 닫기와 괄호 자동 완성을 켜지 않습니다. Tab은 들여쓰기이고, 키보드 사용자는 Esc 다음 Tab으로 나갑니다.
- 색 구분은 `highlight.ts` 하나로 하고 색은 `tokens.css`의 `--editor-*`를 씁니다.
- 읽기 전용 코드는 `syntax`로 문법을 고릅니다. 기본은 `html`이고 `javascript`, `jsx`, 색을 넣지 않는 `text`가 있습니다. 방어 방법 화면의 예시는 `_pages/defense/ui/CodeSample.tsx`가 이 모양으로 보여 줍니다.

## 시뮬레이터

`features/xss-simulation`은 적은 코드를 가짜 페이지에 넣어 **실제로 실행**하고, 일어난 일을 관찰해 보여 줍니다. 문자열을 보고 결과를 추측하지 않습니다.

1. `lib/buildPage.ts`가 코드, 입력 경로(저장형, 반사형, DOM, postMessage), 출력 위치, 방어로 가짜 페이지 HTML을 만듭니다. 화면의 "페이지 소스"는 이 HTML의 본문 그대로입니다.
2. `lib/harness.ts`의 바깥 문서(shell)가 우리 화면의 iframe에 들어가고, 그 안에 안쪽 iframe을 만들어 가짜 페이지를 실행합니다. 두 iframe 모두 `sandbox="allow-scripts"`뿐입니다.
3. 안쪽 문서 맨 앞의 하네스가 일어난 일을 알립니다. script와 인라인 핸들러의 실행, `alert` 호출, 가짜 쿠키와 저장소 읽기, 페이지 머리 변경, CSP가 막은 요청과 인라인 코드가 그 대상입니다.
4. `lib/protocol.ts`가 받은 메시지를 걸러 로그를 만들고 결과(실행됨, 막힘, 동작 대기, 글자로 표시됨, 실행 안 됨)를 정합니다.

지킬 것:

- sandbox에 `allow-same-origin`, top navigation, popup, form, download 권한을 주지 않습니다. origin이 없어 우리 사이트의 쿠키, 저장소, DOM에 닿지 못합니다.
- 안팎 문서에 `RUNNER_CSP`(`default-src 'none'`과 인라인 스크립트만 허용)를 겁니다. 요청은 하나도 나가지 않습니다.
- iframe 자신의 이동(`location`, meta refresh, 링크)은 문서 자신의 CSP로 막을 수 없습니다. 그래서 iframe을 두 겹으로 두고, 바깥 문서의 `frame-src`(여기서는 `default-src 'none'`)가 안쪽 iframe의 이동을 막게 합니다. 한 겹으로 줄이지 않습니다.
- 바깥 문서는 `/simulator/frame.html`이라는 고정된 주소로 엽니다. `srcdoc`으로 넣으면 우리 화면의 CSP를 물려받아 입력한 코드가 실행되지 않습니다. 실행할 문서는 열린 뒤 메시지로 한 번만 보내고, 바깥 문서는 우리 origin에서 온 것만 받습니다. 응답 헤더의 `sandbox`와 `frame-ancestors 'self'` 때문에 주소를 직접 열거나 다른 사이트에 넣어도 쓸 수 없습니다.
- 실행은 "실행" 단추나 Ctrl/⌘+Enter를 누를 때만 합니다. 주소나 저장소에서 코드를 읽어 오지 않고, 공유 링크를 만들지 않습니다.
- 보여 주는 쿠키와 토큰은 `model/presets.ts`의 가짜 값입니다. 예시가 값을 보내는 곳은 예약 도메인 `attacker.example`입니다.
- 부모는 `event.source`가 우리가 만든 iframe인 메시지만 받습니다. 입력한 코드가 같은 통로로 아무 값이나 보낼 수 있으므로, 받은 값은 정해진 종류만 받아 텍스트로만 그리고 개수(100줄)와 길이(300자)를 제한합니다.
- 로그에 "실행"으로 남는 신호는 코드가 실제로 돌아야만 옵니다. script는 실행 직전에 맨 앞에 신호 한 줄을 붙이고, 인라인 핸들러는 이벤트가 닿았을 때 함수로 읽히는지 봅니다.

알려진 한계:

- Chromium은 origin이 없는 sandbox에서 `javascript:` 주소를 실행하지 않습니다. 링크를 눌렀을 때만 하네스가 같은 페이지에서 대신 실행합니다. `location = "javascript:…"`이나 `<iframe src="javascript:…">`는 실행되지 않습니다.
- script 문자열 안에 끼어든 코드는 페이지의 원래 script와 한 덩어리라, `alert`처럼 관찰되는 동작이 없으면 "실행 안 됨"으로 보입니다.
- DNS prefetch와 WebRTC는 CSP로 막지 못합니다. 하네스가 `RTCPeerConnection`을 지우지만, 코드가 iframe을 한 번 더 만들면 되살릴 수 있습니다. 읽을 수 있는 비밀값은 없고, 새어 나갈 수 있는 것은 접속 IP와 코드가 직접 적은 값뿐입니다.
- 무한 반복은 코드를 고쳐서 막지 않습니다. Chrome은 멈춘 iframe을 4초 뒤 자동으로 중지하지만, iframe을 같은 프로세스에서 돌리는 브라우저는 탭이 함께 멈춥니다.
- 격리는 Chromium에서만 e2e로 확인합니다.

## 공유용 스킬

`skills/`는 다른 개발자가 자기 프로젝트에 넣어 쓰는 XSS 점검 스킬입니다. 받아 가는 파일은 두 개입니다.

| 경로                                 | 내용                                                    |
| ------------------------------------ | ------------------------------------------------------- |
| `skills/xss-check/SKILL.md`          | Agent Skills 규격의 스킬. 이 파일 하나로 동작한다       |
| `skills/agents/xss-reviewer.md`      | Claude Code용 읽기 전용 에이전트. 위 스킬을 불러와 쓴다 |
| `skills/.claude-plugin/`             | 위 두 파일을 묶는 플러그인 정보와 아이콘                |
| `.claude-plugin/marketplace.json`    | 이 저장소를 플러그인 마켓플레이스로 쓰게 하는 목록      |
| `evals/xss-check/`                   | 평가용 예제(`cases/`)와 정답표, 채점 기준               |
| `skills/LICENSE`, `skills/README.md` | 이 폴더에만 적용되는 MIT와 안내                         |

- 사이트는 두 파일을 `_pages/skills`에서 빌드할 때 읽어 `/{locale}/skills` 화면에 글자로 보여 주고, `/skills/xss-check/SKILL.md`, `/skills/agents/xss-reviewer.md` 주소로 원문(`text/plain`, `nosniff`)을 내줍니다. 원본은 `skills/`뿐이고 복사본을 두지 않습니다.
- 내주는 파일은 `_pages/skills/model/files.ts`의 두 개로 고정합니다. 요청에서 온 값으로 경로를 만들지 않습니다. 주소에 점이 있어 `proxy.ts`가 언어 주소로 보내지 않습니다.
- Claude 플러그인도 같은 원본을 쓰고, OpenAI Codex CLI도 이 `.claude-plugin/`을 그대로 읽습니다. Codex용 파일을 따로 두지 않습니다. 플러그인 폴더가 `skills/`라서 복사본이 없습니다. `SKILL.md`의 버전을 올리면 `plugin.json`의 `version`도 같이 올려야 설치한 사람이 새 버전을 받습니다. 플러그인 이름 `xss-playground`는 바꾸면 이미 설치한 사람에게서 사라지므로 바꾸지 않습니다. 고친 뒤 `claude plugin validate .`와 `claude plugin validate ./skills --profile directory --strict`로 확인합니다.
- 공식 디렉터리는 플러그인 폴더의 코드 파일과 에이전트의 `skills:` 항목을 받지 않습니다. 그래서 평가 예제는 `evals/`에 두고, 에이전트는 시작할 때 Skill 도구로 스킬을 직접 불러옵니다.
- 스킬 화면에서 받아 간 방법은 GA 이벤트로 남깁니다. 다운로드는 `skill_download`, 복사는 `skill_copy`이고, `file_name`(`SKILL.md`, `xss-reviewer.md`, `install-command`, `plugin-command`, `plugin-repo`, `codex-command`, `skills-cli-command`, `prompt-1`…)과 `method`(`button`은 단추, `selection`은 직접 선택한 복사)를 붙입니다. 복사한 글은 보내지 않습니다. `curl`로 받은 것은 브라우저를 거치지 않아 남지 않습니다.
- 스킬 화면은 도구별 설치 방법, 요청, 보고서 예시, 테스트 흐름 순서로 놓고 두 파일의 원문은 접어 둡니다. 보고서 예시의 항목은 `SKILL.md`의 보고서 형식을 따르고, 만든 예시라고 밝힙니다.
- 스킬 화면에는 광고를 두지 않고, 스킬이 없을 때보다 잘 찾는다고 적지 않습니다. 첫 시험에서 찾는 능력은 차이가 없었습니다(`evals/xss-check/README.md`).
- 스킬의 실제 확인은 XSS Playground 테스트 코드가 기본입니다. 발견마다 테스트 코드와 시나리오 주소(`/{locale}/scenarios/{slug}`, 막는 법은 `#defense`)를 보고서에 넣게 합니다. 주소에 추적용 값을 붙이지 않고, 소스 코드와 발견 내용은 우리 사이트를 포함해 어디로도 보내지 않게 합니다.
- `SKILL.md`의 연결표에 있는 테스트 코드는 `testCodes.ts`가 만드는 코드와 네 언어 모두 같아야 합니다. 시나리오나 코드를 바꾸면 `tests/skills.test.ts`가 어긋난 곳을 알려 줍니다.
- `cases/`는 일부러 취약하게 쓴 읽기용 예제라 tsc, eslint, prettier에서 뺐습니다. 파일 이름과 내용에 정답을 알려 주는 말을 넣지 않습니다.
- 프레임워크 동작을 고칠 때는 공식 문서로 확인하고 링크와 확인한 날짜를 함께 고칩니다.

## 디자인

- 색, 글자 크기, 간격, 모서리는 `_app/styles/tokens.css`의 변수를 씁니다. 가짜 브라우저나 피싱 화면처럼 일부러 다른 모습을 흉내 내는 곳만 예외입니다.
- 버튼, 카드, 배지, 안내, 코드 상자, 화면 머리는 `shared/ui` 부품을 씁니다.
- 목차가 있는 긴 글(학습 노트, 방어 방법, 스킬)은 `Article`로 감싸고 목차는 `Toc`, 용어와 설명 목록은 `TermList`를 씁니다. 글에서 시나리오로 보내는 링크 줄은 `entities/scenario`의 `ScenarioLinks`를 씁니다.
- 고르는 부품은 쓰임에 맞춥니다. 2~5개 가운데 하나는 `SegmentedControl`, 목록을 거르는 분류는 `ChipGroup`, 바로 거르는 검색은 `SearchField`를 씁니다. 묶음은 Tab 한 번으로 들어와 화살표 키로 옮깁니다.
- 코드는 `CodeBlock`으로 보여 줍니다. 머리줄에 이름과 복사 단추를 두고, 긴 코드는 `maxLines`로 접습니다. `CopyButton`은 세 상태의 폭을 미리 잡아 옆 요소를 밀지 않습니다.
- 움직임은 `--motion-hover`(160ms)와 `--motion-panel`(240ms)만 쓰고, transform과 opacity만 움직입니다. 장식을 위한 움직임은 넣지 않습니다. hover는 `@media (hover: hover)` 안에 둡니다.
- 그림자는 검색 창, 메뉴처럼 내용 위에 뜨는 층에만 씁니다.
- 상태는 색만으로 알리지 않습니다. 체크, 손잡이 위치, 막대 같은 모양을 함께 씁니다.
- 시나리오 검색 창은 `/` 키로 엽니다. 브라우저가 쓰는 Ctrl+K, ⌘K는 가로채지 않습니다.
- PC(1366, 1440, 1920px)를 먼저 맞추고 모바일에서 가로로 넘치지 않는지 확인합니다.

## 방문 분석

주요 행동은 `shared/lib`의 `trackEvent`로 GA에 남깁니다.

| 이벤트                         | 남기는 때                              | 붙이는 값                                                                                      |
| ------------------------------ | -------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `test_code_copy`               | 테스트 코드 복사                       | `scenario`, `mode`, `place`(`list` 홈 목록, `scenario` 상세 화면, `check` 점검 화면), `method` |
| `test_code_download`           | 테스트 코드 파일 다운로드              | `scenario`, `mode`                                                                             |
| `check_prompt_copy`            | 점검 화면의 AI 요청 복사               | `method`                                                                                       |
| `variant_copy`                 | 필터 시험용 변형 코드 복사             | `scenario`, `method`                                                                           |
| `embed_code_copy`              | 임베드용 iframe 코드 복사              | `scenario`, `method`                                                                           |
| `simulator_open`               | 우리 화면의 링크로 시뮬레이터에 들어감 | `place`(`home_hero`, `navigation`, `skills_flow`)                                              |
| `simulator_run`                | 시뮬레이터 실행(단추, 단축키)          | `example`(고른 예시), `code_edited`(`yes`, `no`), `flow`, `context`, `defense`                 |
| `skill_download`, `skill_copy` | 스킬 받아 가기                         | "공유용 스킬" 참고                                                                             |

- `method`는 `button`(복사 단추)이나 `selection`(직접 선택한 복사)입니다.
- 코드에 정해 둔 이름만 보냅니다. 복사한 글, 시뮬레이터에 적은 코드, 실행 결과, 검색어는 보내지 않습니다.
- `/embed/*`와 도착 화면에는 GA가 없어 아무것도 남지 않습니다.
- 이벤트를 더하거나 바꾸면 위 표와 개인정보처리방침의 네 언어 문구, `e2e/analytics.spec.ts`를 함께 고칩니다.

## 광고

- 광고는 홈 중간과 시나리오 상세의 오른쪽, 두 곳에만 `AdSlot`으로 둡니다. 복사 단추나 메뉴와 붙이지 않습니다.
- 광고가 스크롤을 따라다니게 고정하지 않습니다. 애드센스가 떠다니는 광고를 금지합니다.
- 애드센스 스크립트는 `AdSlot`이 불러옵니다. 도착 화면, `/embed`, 시뮬레이터에는 `AdSlot`을 넣지 않습니다.
- 애드센스 심사가 끝나면 `next.config.js`의 `ADSENSE_APPROVED`를 `true`로 바꿉니다. 그 전에는 광고 칸도 스크립트도 나가지 않습니다.
- 광고 칸은 광고가 채워진 뒤에만 나타납니다. 비었거나 차단기로 막히면 처음부터 끝까지 보이지 않습니다.
- 계정 ID는 Vercel 운영 배포에서만 채워져 로컬과 미리보기에는 광고가 나오지 않습니다. 광고를 확인하려고 직접 누르지 않습니다.

## 다국어

- 여러 화면이 쓰는 문구는 `shared/i18n/{ko,en,ja,zh}.ts`, 한 화면이나 기능만 쓰는 문구는 그 조각의 `i18n/`에 둡니다.
- `tests/i18n.test.ts`가 네 언어의 키, 자리표시자, 번역되지 않은 문장을 검사합니다. 변수나 함수로 조립한 문구 표는 자동으로 읽지 못하므로, 새로 만들면 검사가 실패합니다. 그때 테스트의 목록에 직접 추가합니다.
- 언어 전환 링크를 누르면 고른 언어를 `lang` 쿠키에 1년 동안 기억합니다. `proxy.ts`는 이 쿠키와 주소의 언어가 다르면 고른 언어의 같은 화면으로 보냅니다. 쿠키가 없으면 주소의 언어를 그대로 보여 주므로 검색 로봇은 영향을 받지 않습니다. 언어 전환 링크는 미리 받아 두지 않습니다(`prefetch={false}`). 미리 받으면 고르기 전의 언어로 보내진 결과가 남습니다.

## CSP

- `proxy.ts`가 `/{locale}` 화면마다 새 nonce를 만들어 `shared/config/contentSecurityPolicy.ts`의 정책을 겁니다. 방어 방법 화면에서 권하는 정책과 같게 둡니다.
- Next는 자기 스크립트에 nonce를 스스로 붙입니다. 직접 적는 인라인 스크립트와 `next/script`에는 `x-nonce` 헤더의 값을 넘깁니다. 인라인 이벤트 핸들러와 `javascript:` 주소는 실행되지 않습니다.
- 다른 사이트의 iframe에서도 도착 화면이 열려야 하므로 `frame-ancestors`는 걸지 않습니다.
- `/embed/*`에는 이 정책을 걸지 않습니다. 사용자의 서비스에 붙여 sandbox와 그 서비스의 정책을 시험하는 화면입니다.
- `e2e/csp.spec.ts`가 화면마다 막힌 스크립트가 없는지, 끼워 넣은 인라인 코드가 막히는지 검사합니다.

## 검색 노출

- 색인하지 않는 화면은 `/embed/*`와 `/{locale}/redirected`입니다. 화면의 noindex 메타와 `next.config.js`의 `X-Robots-Tag` 헤더로 함께 알립니다. `robots.txt`로 막으면 검색 로봇이 noindex를 읽지 못하므로 막지 않습니다.
- 나머지 화면은 색인합니다. 홈과 시나리오 제목에는 찾는 말인 "XSS 테스트"를 네 언어로 넣습니다.
- 공유 그림은 `public/og.png`(1200x630)입니다.
- `tests/seo.test.ts`와 `e2e/pages.spec.ts`가 위 구분을 검사합니다.

## 검사

| 명령            | 확인하는 것                                                                                                                        |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `yarn test`     | FSD 규칙, 번역 누락, 테스트 코드와 도착 주소의 안전 조건, 시뮬레이터 문서의 CSP와 메시지 검사, 공유용 스킬의 규격                  |
| `yarn test:e2e` | 복사한 코드를 별도 로컬 페이지에서 실행해 도착 화면까지 가는 흐름, 주요 주소, 시뮬레이터의 실행 결과와 격리, 스킬 화면과 원문 주소 |

e2e는 `yarn build` 결과를 띄웁니다. 처음에는 `npx playwright install chromium`이 필요합니다.

PR을 올리거나 main에 병합하면 `.github/workflows/ci.yml`이 lint, 형식, 타입, `yarn test`, 빌드, e2e를 모두 돌립니다.
