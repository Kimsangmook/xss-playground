import type { MetadataRoute } from "next";
import { SITE_URL } from "@/shared/config";

export const robots = (): MetadataRoute.Robots => ({
  rules: [
    /**
     * /embed/* 와 /{locale}/redirected 는 테스트용이라 검색 결과에 올리지 않지만,
     * robots.txt 로 차단하면 Googlebot 이 noindex 를 볼 수 없다. 크롤은 열어두고
     * noindex 메타와 X-Robots-Tag 헤더(next.config.js)가 색인 제외를 담당하게 한다.
     */
    { userAgent: "*", allow: "/" },
  ],
  sitemap: `${SITE_URL}/sitemap.xml`,
  host: SITE_URL,
});
