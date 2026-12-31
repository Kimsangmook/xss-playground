import { SHELL_DOCUMENT, SHELL_HEADERS } from "@/features/xss-simulation";

/** 시뮬레이터가 코드를 실행하는 iframe의 바깥 문서 */
export const getFrame = () =>
  new Response(SHELL_DOCUMENT, { headers: SHELL_HEADERS });
