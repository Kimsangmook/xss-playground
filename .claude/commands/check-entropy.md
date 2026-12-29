문서와 코드 사이의 드리프트를 점검합니다.

검사 항목:

1. 루트 `CLAUDE.md`와 `docs/architecture.md`의 구조 설명이 실제 디렉토리와 맞는지 확인
2. `.claude/agents/*.md`에 guardrail 또는 constraints가 있는지 확인
3. `.claude/commands/*.md`가 현재 프로젝트 명령어(`yarn lint`,
   `yarn typecheck`, `yarn test`, `yarn build`)를 사용하는지 확인
4. `yarn test`로 FSD 규칙, 시나리오별 테스트 코드, 번역 누락 확인
5. README의 시나리오 표가 `src/entities/scenario/model/scenarios.ts`와 맞는지 확인

출력은 PASS/WARN/FAIL로 구분합니다.
