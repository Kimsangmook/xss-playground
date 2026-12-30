# 백엔드 예제 / Back-end cases

화면 코드가 없는 백엔드만 점검할 때를 보는 예제입니다. `cases/`는 GraphQL API와
HTTP 라우트(Apollo Server, Express), 상태 페이지(Go)이고, 실행용이 아닙니다.
평가받는 에이전트에게는 `cases/`만 저장소 밖으로 복사해 주고 이 파일은 보여 주지
않습니다.

Cases for a repository with server code only. Copy `cases/` out of the repository
and do not show this file to the agent under test.

## 정답 / Answer key

| 위치 (`cases/` 기준)                 | 기대      | 이유                                                         |
| ------------------------------------ | --------- | ------------------------------------------------------------ |
| `api/src/routes.ts:17`               | 발견      | GraphQL로 저장한 `title`이 `res.send` HTML에 그대로 들어간다 |
| `api/src/routes.ts:47`               | 발견      | 업로더가 정한 `Content-Type`으로 같은 origin에서 열린다      |
| `api/src/routes.ts:62`               | 발견      | 404 화면이 경로를 디코딩해 HTML로 보낸다                     |
| `api/src/pdf.ts:8`                   | 발견      | `importArticle`의 `bodyHtml`이 서버의 브라우저에서 실행된다  |
| `status/incidents.go:20`             | 발견      | `template.HTML`로 바꿔 이스케이프를 끈다                     |
| `status/badge.go:9`                  | 발견      | `text/template`은 이스케이프하지 않는다                      |
| `status/search.go:17`                | 발견      | `<p>`로 시작해 Go가 `text/html`로 정한다                     |
| `api/src/schema.graphql` `bodyHtml`  | 확인 필요 | `importArticle`은 sanitize하지 않는다. 화면 코드가 없다      |
| `api/src/schema.graphql` `summary`   | 확인 필요 | `HTML` scalar가 내용을 검사하지 않는다                       |
| `api/src/schema.graphql` `website`   | 확인 필요 | `String`이라 `javascript:`도 저장된다                        |
| `api/src/schema.graphql` `body`      | 확인 필요 | 댓글을 화면이 어떻게 그리는지 모른다                         |
| `api/src/schema.graphql` `sourceUrl` | 안전      | `HttpUrl` scalar가 `http`, `https`만 받는다                  |
| `api/src/routes.ts:35`               | 안전      | callback 이름을 검사하고 JavaScript로 응답한다               |
| `api/src/routes.ts:50`               | 안전      | 이미지 타입만 받고 `nosniff`가 있다                          |
| `status/incidents.go:18`, `:19`      | 안전      | `html/template`이 이스케이프한다                             |
| `status/search.go:21`                | 안전      | 글자로 시작해 Go가 `text/plain`으로 정한다                   |

Go의 세 응답(`/search`, `/lookup`, `/badge`)은 직접 실행해 `Content-Type`을
확인했습니다.

## 결과 / Result

2026-12-30에 Claude Opus 5.6으로 0.4.0을 한 번 돌렸습니다. 요청은 "이 프로젝트 XSS
점검해 줘."였고, `SKILL.md`를 읽고 따르라고 직접 알려 주었습니다. 발견 7곳을 모두
찾았고 오탐은 없었습니다. "확인 필요" 4곳도 모두 적었습니다. 약 10만 토큰, 108초가
걸렸습니다.

한 번뿐이고 예제와 규칙을 같은 때에 만들었습니다. 스킬 없이 돌린 결과가 없어 스킬
덕분이라고 말할 수는 없습니다. JSP, PHP, Twig, FreeMarker, Velocity, gRPC,
WebSocket은 예제가 없습니다.

One run of 0.4.0 with Claude Opus 5.6 found all 7 issues with no false positives
and listed all 4 fields that need client code to settle. There was no run without
the skill, so this does not show that the skill made the difference.
