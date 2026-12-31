/**
 * 화면의 CSP. 방어 방법 화면에서 권하는 정책과 같다.
 * 이번 응답의 nonce가 붙은 스크립트와 그 스크립트가 불러온 것만 실행된다.
 * React는 개발 서버에서만 eval을 쓴다.
 */
export const createContentSecurityPolicy = (nonce: string, isDev: boolean) =>
  [
    `script-src 'nonce-${nonce}' 'strict-dynamic'${
      isDev ? " 'unsafe-eval'" : ""
    }`,
    "object-src 'none'",
    "base-uri 'none'",
  ].join("; ");
