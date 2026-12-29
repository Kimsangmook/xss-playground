/**
 * 분석과 광고를 켜는 화면인지 정한다.
 * 도착 화면 주소의 # 뒤에는 테스트한 사이트 주소가 있어 외부 도구에 넘기지 않는다.
 */
export const isTracked = (pathname: string) =>
  !/^\/embed(\/|$)/.test(pathname) &&
  !/^\/[a-z]{2}\/redirected\/?$/i.test(pathname);
