// 애드센스 사이트 심사가 끝나면 true로 바꾼다.
// 그 전에는 채워질 광고가 없어 광고 칸과 스크립트를 아예 내보내지 않는다.
const ADSENSE_APPROVED = false;

// 테스트용 화면은 검색 결과에 올리지 않는다. HTML의 noindex 메타와 같은 뜻의 헤더다.
const NOINDEX = { key: "X-Robots-Tag", value: "noindex, nofollow" };

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 스킬 화면은 요청마다 그려지며 skills/의 원문을 읽는다. 경로를 실행 중에 만들어
  // Next가 스스로 찾지 못하므로, 배포 묶음에 두 파일을 직접 넣는다.
  outputFileTracingIncludes: {
    "/*/skills": [
      "./skills/xss-check/SKILL.md",
      "./skills/agents/xss-reviewer.md",
    ],
  },
  // 로컬 도메인으로 연 개발 서버가 자기 자원을 막지 않게 한다.
  allowedDevOrigins: ["local.xss-playground.com"],
  // 개발 서버가 AGENTS.md를 만들지 않게 한다. 작업 안내는 CLAUDE.md 하나로 둔다.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // 미리보기와 로컬에서는 광고를 띄우지 않아 잘못된 노출이 쌓이지 않게 한다.
  // 광고 계정 ID는 ads.txt에도 공개되는 값이다.
  env: {
    NEXT_PUBLIC_ADSENSE_ID:
      process.env.NEXT_PUBLIC_ADSENSE_ID ??
      (ADSENSE_APPROVED && process.env.VERCEL_ENV === "production"
        ? "ca-pub-1661067141345301"
        : ""),
  },
  // /embed/* 페이지는 사용자가 자기 서비스에 iframe 으로 붙여 넣어야 테스트가 가능하다.
  // frame-ancestors 를 열어 임베드 가능한 테스트 페이로드로 유지한다.
  //
  // 주의: CSP frame-ancestors 는 `*` 만으로는 sandbox iframe 의 null origin 을
  // 매칭하지 못해, 시뮬레이션 보드의 sandbox(srcDoc) 내부에서 /embed/ 페이지를
  // 임베드할 때 차단된다. `'self'` 추가 + X-Frame-Options 제거(Next 기본도 X-FO 안 붙음)로
  // sandbox 안에서도 same-origin 으로 보이는 embed 임베드를 허용한다.
  async headers() {
    return [
      // 공유용 스킬 원문은 글자로만 읽힌다. 종류는 src/_pages/skills가 정한다.
      {
        source: "/skills/:path*",
        headers: [{ key: "X-Content-Type-Options", value: "nosniff" }],
      },
      {
        source: "/embed/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' *;",
          },
          NOINDEX,
        ],
      },
      { source: "/:locale(ko|en|ja|zh)/redirected", headers: [NOINDEX] },
    ];
  },
  // 기존 /[locale]/embed-helper 경로를 시뮬레이터 신규 경로로 영구 redirect.
  // 외부 백링크와 검색엔진 인덱스에 남아있는 옛 URL 의 SEO 자산을 보존한다.
  async redirects() {
    return [
      {
        source: "/:locale(ko|en|ja|zh)/embed-helper",
        destination: "/:locale/simulator",
        permanent: true,
      },
      {
        // locale prefix 없이 들어온 경우도 처리 (proxy 가 locale 붙이기 전에 가로채지지 않음)
        source: "/embed-helper",
        destination: "/simulator",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
