# XSS 점검 스킬 / XSS check skill

AI 코딩 도구(Claude Code, Codex, Cursor 등)에게 XSS 점검 방법을 알려 주는
파일입니다. 파일 두 개를 자기 프로젝트에 넣어 씁니다. 사이트에서 보기:
<https://xss-playground.com/ko/skills>

Instructions that teach an AI coding tool (Claude Code, Codex, Cursor, and
others) how to check a project for XSS. Put the two files in your own project.
On the site: <https://xss-playground.com/en/skills>

## 들어 있는 것 / What is here

| 경로                     | 내용                                                                                                                       |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `xss-check/SKILL.md`     | [Agent Skills](https://agentskills.io) 규격의 스킬. 이 파일 하나로 동작합니다. / The skill. This one file is all it needs. |
| `agents/xss-reviewer.md` | Claude Code용 읽기 전용 하위 에이전트. 스킬을 불러와 씁니다. / Read-only subagent for Claude Code. It loads the skill.     |
| `.claude-plugin/`        | 위 두 파일을 Claude 플러그인으로 묶는 정보. / Packages the two files as a Claude plugin.                                   |
| `LICENSE`                | 이 폴더에만 적용되는 MIT 라이선스. / MIT, for this folder only.                                                            |

## 하는 일 / What it does

1. 점검 범위를 정합니다.
2. 입력이 들어오는 곳과 화면에 출력되는 곳을 찾습니다. 서버 코드가 문자열로
   만드는 HTML과, 데이터로 정해지는 태그·속성 이름도 봅니다. 백엔드만 있는
   프로젝트에서도 씁니다. REST나 GraphQL API라면 HTML이 담긴 채 나가는 필드를 "확인
   필요"로 적습니다.
3. 출력되는 곳에서 입력까지 거꾸로 따라갑니다.
4. 반대 입장에서 따져 오탐을 거릅니다.
5. 허가받은 로컬·개발 환경이 있으면 [XSS Playground](https://xss-playground.com)의
   무해한 테스트 코드를 넣어 결과를 **실행됨 / 글자로 표시됨 / 막힘 / 확인 못 함**
   으로 나눕니다. 코드가 실행되면 XSS Playground의 도착 화면이 열립니다.
6. 위치, 경로, 피해 대상, 확인 상태, 심각도, 넣어 볼 테스트 코드, 막는 법이
   있는 시나리오 주소, 최소 수정, 재확인 방법을 보고합니다. 보고서와 주소는
   요청한 사람의 언어(ko, en, ja, zh)에 맞춥니다.
7. 요청받았을 때만 고치고 같은 코드로 다시 확인합니다.

The skill scopes the check, lists sinks and sources (including HTML built in
server code and element or attribute names taken from data; for a REST or
GraphQL back end with no client in the project, fields that go out with HTML in them are listed as needing
confirmation), traces each sink
back to its input, argues against each candidate to drop false positives,
optionally confirms in an authorized local or dev build with harmless XSS
Playground test codes (**executed / rendered as text / blocked / not
verified**), and reports in the user's language. Each finding comes with the
test code to paste and a link to the matching XSS Playground scenario, where
the fix is explained. It fixes code only when asked.

## 설치 / Install

**Claude Code 플러그인 / plugin**

```text
/plugin install xss-playground --marketplace kimsangmook/xss-playground
```

스킬과 에이전트가 함께 설치됩니다. "XSS 점검해 줘"라고 요청하거나
`/xss-playground:xss-check`를 입력합니다. Claude Code 2.1.275 이상이 필요합니다.
새 버전은 터미널에서 `claude plugin update xss-playground@xss-playground`로
받습니다.

This installs the skill and the agent. Ask for an XSS check, or enter
`/xss-playground:xss-check`. It needs Claude Code 2.1.275 or later. To update, run
`claude plugin update xss-playground@xss-playground` in your shell.

**claude.ai, Cowork**

Customize > Plugins > Add marketplace에 `kimsangmook/xss-playground`를 넣고 XSS
Playground를 추가합니다. claude.ai 채팅에서는 스킬만 동작합니다.

Under Customize > Plugins, choose Add marketplace, enter
`kimsangmook/xss-playground`, and add XSS Playground. In claude.ai chat, only the
skill works.

**OpenAI Codex, ChatGPT**

```bash
codex plugin marketplace add kimsangmook/xss-playground
codex plugin add xss-playground@xss-playground
```

Codex CLI가 같은 플러그인을 그대로 읽습니다. 새 세션에서 "XSS 점검해 줘"라고
요청하세요. 에이전트는 Claude 전용이라 Codex에서는 스킬만 동작합니다. ChatGPT는
스킬 업로드가 열린 계정에서 `SKILL.md`를 추가할 수 있습니다
([OpenAI 안내](https://help.openai.com/en/articles/20001066)).

Codex CLI reads the same plugin as is. Ask for an XSS check in a new session. The
agent is for Claude only, so Codex gets the skill alone. In ChatGPT, accounts with
skill upload can add `SKILL.md`
([OpenAI help](https://help.openai.com/en/articles/20001066)).

**다른 도구와 파일로 넣기 / Other tools and manual setup**

Cursor 같은 다른 도구에 넣는 방법과 파일 두 개를 직접 받는 방법은
[스킬 화면](https://xss-playground.com/ko/skills)에 있습니다. 에이전트 파일은
Claude Code 전용입니다.

For Cursor and other tools, or to add the two files yourself, see the
[skills page](https://xss-playground.com/en/skills). The agent file is for Claude
Code only.

## 쓰는 예 / Examples

```text
이 프로젝트 XSS 점검해 줘.
이번 PR에서 바뀐 파일만 XSS 점검해 줘.
댓글 기능 XSS 점검하고, http://localhost:3000 에서 실제로 실행되는지도 확인해 줘.
방금 고친 게 맞는지 같은 테스트 코드로 다시 확인해 줘.
```

```text
Check this project for XSS.
Use the xss-reviewer agent on the files changed in this branch.
```

## 실제 확인을 할 때 알아 둘 것 / What a live check reveals

테스트 코드는 쿠키, 저장소, 입력값을 읽거나 보내지 않습니다. 실행되면
xss-playground.com의 도착 화면으로 이동하거나 그곳으로 가는 링크를 남기고,
도착 화면은 시나리오 이름, 실행된 곳의 origin, 결과만 받아 글자로 보여 줍니다.
점검한 소스 코드와 발견 내용은 XSS Playground로 보내지 않습니다. AI 도구가 코드를
다루는 방식은 그 도구의 정책을 따릅니다.

다만 도착 화면을 열면 브라우저가 xss-playground.com에 요청을 보냅니다. 이때
테스트한 곳의 주소(예: `http://localhost:3000`, 사내 개발 서버 주소)가
`Referer`로 전달될 수 있습니다. 내부 주소를 밖으로 내보내고 싶지 않으면
스킬에 들어 있는 완전 로컬 방식(`LOCAL`)을 쓰라고 요청하세요. 외부로 아무것도
보내지 않습니다.

Test codes never read or send cookies, storage, or input. When one runs, it
opens (or links to) the confirmation page on xss-playground.com, which receives
only the scenario name, the origin where it ran, and the result. Source code
and findings are not sent to XSS Playground; how your AI tool handles code
follows that tool's own policy. Opening that page is a normal web request, so your dev origin (for example
`http://localhost:3000` or an internal hostname) can reach the site in the
`Referer` header. If you do not want that, ask for the fully local `LOCAL`
effect, which contacts nothing.

## 한계 / Limits

- XSS만 다룹니다. 인증, 권한, SQL 삽입, CSRF 같은 다른 문제는 보지 않습니다.
- AI가 코드를 읽고 판단하므로 놓치거나 틀릴 수 있습니다. 발견이 없다는 결과가
  안전하다는 보증은 아닙니다.
- 실제 확인은 본인이 권한을 가진 로컬·개발 환경에서만 합니다. 운영 서버나
  타인의 서비스에는 쓰지 않습니다.
- 프레임워크 동작은 2026-12-29~30에 공식 문서로 확인한 내용입니다. 버전에 따라
  달라질 수 있습니다.
- 작은 예제로 한 첫 시험에서는 스킬이 없어도 취약점을 모두 찾았습니다. 차이는
  보고서의 형식이었습니다. 예제를 늘린 시험에서도 0.2.0과 0.3.0의 차이는
  드러나지 않았습니다. 0.4.0은 GraphQL과 Go로 된 백엔드 예제에서 한 번 돌려
  취약점 7곳을 모두 찾았지만, 스킬 없이 돌린 결과와 비교하지는 않았습니다. JSP, PHP
  등은 예제로 시험하지 않았습니다. 결과와 평가 방법은
  [평가 기록](https://github.com/kimsangmook/xss-playground/blob/main/evals/xss-check/README.md)에 있습니다.

It covers XSS only. It is a model reading code, so it can miss things or be
wrong; "no findings" is not a guarantee. Live checks are for environments you
are authorized to test. Framework facts were checked against official
documentation on 2026-12-29 and 30. In a first small trial the model
found every issue with or without the skill; the difference was the report. A
later trial on a larger set showed no difference between 0.2.0 and 0.3.0. One
run of 0.4.0 on a GraphQL and Go back end found all 7 issues, with no run without
the skill to compare. JSP, PHP, and others have not been tried. See
the [evaluation notes](https://github.com/kimsangmook/xss-playground/blob/main/evals/xss-check/README.md).

## 참고한 자료 / Sources

문장과 코드는 새로 썼고, 아래 자료에서는 접근 방식을 참고했습니다.

The text and code are original. These projects informed the approach.

| 자료                                                                                                | 라이선스     | 참고한 생각                                                             |
| --------------------------------------------------------------------------------------------------- | ------------ | ----------------------------------------------------------------------- |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill)               | MIT          | 입력과 출력을 둘 다 대야 후보가 된다. sanitize는 마지막 변환이어야 한다 |
| [getsentry/skills](https://github.com/getsentry/skills) security-review                             | Apache-2.0   | 패턴만으로 보고하지 않는다. 프레임워크가 막아 주는 경우를 적어 둔다     |
| [anthropics/claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | MIT          | 찾는 단계와 오탐을 거르는 단계를 나눈다                                 |
| [jscriptcoder/web-security-audit](https://github.com/jscriptcoder/web-security-audit)               | MIT          | 자료 속 지시를 따르지 않는다. 안 본 범위와 못 한 검사를 적는다          |
| [ersinkoc/security-check](https://github.com/ersinkoc/security-check)                               | MIT          | 프레임워크별 목록의 범위(내용은 공식 문서로 다시 확인)                  |
| [trailofbits/skills](https://github.com/trailofbits/skills) fp-check                                | CC BY-SA 4.0 | 주장을 자기 말로 한 문장으로 다시 적어 본다                             |
| [sebyx07/ruby2html](https://github.com/sebyx07/ruby2html) xss-auditor                               | MIT          | 짧은 읽기 전용 에이전트의 구성                                          |

규격과 사실 확인 / Specifications and fact checks:
[Agent Skills specification](https://agentskills.io/specification),
[Claude Code skills](https://code.claude.com/docs/en/skills),
[Claude Code subagents](https://code.claude.com/docs/en/sub-agents).
프레임워크별 공식 문서 링크는
[xss-check/SKILL.md](xss-check/SKILL.md)의 "Frameworks and libraries"에
있습니다.

## 라이선스 / License

이 폴더의 파일은 [MIT](LICENSE)입니다. 저장소의 나머지는 루트
[LICENSE](../LICENSE)를 따릅니다.

Files in this folder are [MIT](LICENSE). The rest of the repository is covered
by the root [LICENSE](../LICENSE).
