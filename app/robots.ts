import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const robots = (): MetadataRoute.Robots => ({
  rules: [
    /**
     * /embed/* 는 iframe 실행 전용이라 검색 결과에는 올리지 않지만, robots.txt 로
     * 차단하면 Googlebot 이 embed layout 의 noindex 메타를 볼 수 없다. 크롤은 열어두고
     * noindex 메타가 색인 제외를 담당하게 한다.
     */
    { userAgent: "*", allow: "/" },
  ],
  sitemap: `${SITE_URL}/sitemap.xml`,
  host: SITE_URL,
});

export default robots;
