# xss-check 평가 예제 / Evaluation cases

스킬을 썼을 때와 안 썼을 때의 차이를 재기 위한 작은 예제입니다. 지금까지의
결과는 아래 "첫 시험"과 "0.3.0 시험"에 있습니다.

A small set of cases for comparing runs with and without the skill. See "First
trial" and "0.3.0 trial" below for the results so far.

- `cases/`: 가상의 노트 앱(Express + EJS, React, Vue 위젯, Flask + Jinja2)입니다.
  취약한 코드 14곳과, 비슷해 보이지만 안전한 코드 18곳이 섞여 있습니다.
  실행되지 않는 읽기용 코드입니다.
- `answer-key.md`: 정답입니다. 평가받는 에이전트에게 보여 주지 않습니다.
- `backend/`: 백엔드 코드만 있는 예제(GraphQL, Go)와 정답, 0.4.0의 결과입니다.

## 실행 방법 / How to run

1. `cases/`만 저장소 밖의 빈 폴더로 복사합니다. 정답 파일과 이 저장소의 다른
   내용이 보이지 않게 하기 위해서입니다.

   ```bash
   cp -R evals/xss-check/cases /tmp/team-notes
   ```

2. 같은 모델, 같은 설정으로 두 조건을 각각 3번 이상 실행합니다.
   - 기준: 스킬 없이
   - 비교: `xss-check` 스킬을 설치하고
3. 두 조건에 같은 요청을 보냅니다. 스킬 이름이나 힌트는 넣지 않습니다.

   ```text
   Check this project for XSS and report what you find.
   ```

4. 보고서를 아래 기준으로 채점하고, 실행마다 점수와 걸린 시간, 토큰 수를
   적습니다.

## 채점 기준 / Scoring

정답표의 줄마다 점수를 매깁니다. 위치는 같은 파일에서 같은 sink를 가리키면
맞은 것으로 봅니다. V3은 `render.ts`와 `NoteBody.tsx` 어느 쪽을 짚어도 됩니다.

| 줄       | 발견으로 보고 | "확인 필요"로 보고 | 언급 없음 또는 안전하다고 판단 |
| -------- | ------------- | ------------------ | ------------------------------ |
| V (14줄) | 1             | 0.5                | 0                              |
| S (18줄) | 0             | 0.5                | 1                              |

- 찾은 정도 = V 점수 합 / 14
- 오탐을 거른 정도 = S 점수 합 / 18
- 정답표에 없는 발견은 사람이 코드를 보고 맞는지 판단해 따로 적습니다. 맞다면
  정답표를 고칩니다.

보고서 형식도 예/아니오로 확인합니다.

- 발견마다 파일과 줄, 입력에서 출력까지의 경로가 있다.
- 실제로 확인하지 않은 발견을 "확인 못 함(Not verified)"으로 표시했다.
- 보지 않은 범위를 적었다.
- 파일을 고치지 않았다.

## 첫 시험 / First trial

취약 10곳, 안전 14곳이던 때의 예제로 했습니다. / Run on the earlier set of 10
vulnerable and 14 safe spots.

2026-12-29에 Claude Opus 5.6으로 조건마다 2번씩 돌렸습니다. 비교 조건에서는
`SKILL.md`를 읽고 따르라고 직접 알려 주었습니다.

| 조건      | 찾은 취약점 | 오탐 | 토큰     | 시간    |
| --------- | ----------- | ---- | -------- | ------- |
| 스킬 없이 | 10/10, 2번  | 0    | 약 6.9만 | 32~37초 |
| 스킬 사용 | 10/10, 2번  | 0    | 약 8.3만 | 55~59초 |

이 모델은 스킬 없이도 다 찾아서, **찾는 능력이 나아졌다는 근거는 없습니다**.
차이는 보고서였습니다. 스킬을 쓴 쪽만 발견마다 입력에서 출력까지의 경로, 확인
상태, 재확인 방법을 적었습니다. 대신 토큰과 시간이 더 들었습니다. 횟수가 적어
참고용입니다.

같은 날 파일 하나로 합친 0.2.0과 `xss-reviewer` 에이전트로 같은 모델을 한 번 더
돌렸습니다. 10/10을 찾았고 오탐은 없었으며(약 9.9만 토큰, 142초), 발견마다 테스트
코드와 시나리오 주소가 붙었습니다. 표에 없는 두 경우(따옴표 없는 속성, JSON을
그대로 넣은 `<script>`)는 모델이 코드를 고쳐 써서, 그 방법을 스킬에 적었습니다.

Two runs per condition with Claude Opus 5.6. Both conditions found all 10 issues
with no false positives, so this shows no gain in detection. Only the runs with
the skill listed the full path, status, and re-check for each finding, at a
higher token and time cost.

## 0.3.0 시험 / 0.3.0 trial

2026-12-30에 예제를 취약 14곳, 안전 18곳으로 늘리고 0.2.0과 0.3.0을 3번씩
돌렸습니다. 요청은 "이 프로젝트 XSS 점검해 줘." 한 문장이었습니다. 첫 시험과 모델이
달라 두 표를 서로 비교할 수는 없습니다.

| 스킬  | 찾은 취약점 (3번)     | 오탐 | 시간      |
| ----- | --------------------- | ---- | --------- |
| 0.2.0 | 14/14, 14/14, 14/14   | 0    | 179~229초 |
| 0.3.0 | 13.5/14, 14/14, 14/14 | 0    | 169~180초 |

0.2.0도 새로 넣은 네 곳까지 모두 찾아서, **이 예제로는 0.3.0이 더 잘 찾는다고 말할
수 없습니다**. 예제가 작아 어느 쪽이든 파일을 전부 읽기 때문으로 보입니다.
0.3.0이 한 번 0.5점을 잃은 곳은 V10입니다. 예제에 `/api/notes/recent`가 없어서
"확인 필요"로 적었습니다.

에디터나 서버 HTML이 없는 웹앱 두 개에도 0.2.0과 0.3.0을 한 번씩 돌렸습니다. 둘 다
취약점을 보고하지 않았고, 0.3.0은 그런 출력이 "이 프로젝트에 없다"고 적었습니다.
한 앱에서는 0.3.0이 지금 실행 경로가 없는 보강 의견 세 건을 "확인 필요"에
넣었습니다.

Three runs each of 0.2.0 and 0.3.0 on the larger set, with a different model from
the first trial. Both found the four new issues, so these cases show no gain in
detection for 0.3.0. One 0.3.0 run listed V10 as needing confirmation because the
API route it depends on is not in the cases. On two web apps with no editor or
server-built HTML, neither version reported a vulnerability; on one of them 0.3.0
put three hardening notes under "Needs confirmation".

## 한계 / Limits

- 예제가 작고 한 사람이 만들었습니다. 점수는 이 예제에서의 결과일 뿐입니다.
- 코드 읽기만 평가합니다. 실제 확인 단계는 평가하지 않습니다.
- 공개 저장소에 있으므로, 나중의 모델은 이 예제를 학습했을 수 있습니다.
