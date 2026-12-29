"use client";

import { useEffect, useState } from "react";
import { SITE_URL } from "@/shared/config";

const LOCAL_HOSTS = ["localhost", "127.0.0.1", "local.xss-playground.com"];

/**
 * 복사하는 코드에 넣을 우리 사이트 주소.
 * 프리뷰 배포 주소가 코드에 박히지 않게 운영 주소를 쓰고, 로컬 개발에서만 현재 주소를 쓴다.
 */
export const useSiteOrigin = () => {
  const [origin, setOrigin] = useState(SITE_URL);

  useEffect(() => {
    if (LOCAL_HOSTS.includes(window.location.hostname)) {
      setOrigin(window.location.origin);
    }
  }, []);

  return origin;
};
