const MAX_ORIGIN_LENGTH = 200;

export type TArrivalResult = "worked" | "blocked";

export interface IArrival {
  /** 테스트 코드가 알려 준 위치. 누구나 주소를 꾸밀 수 있어 참고용이다. */
  place:
    | { kind: "site"; origin: string }
    /** file:// 문서나 출처가 없는 iframe */
    | { kind: "opaque" }
    | { kind: "unknown" };
  result?: TArrivalResult;
}

const parsePlace = (value: string | null): IArrival["place"] => {
  if (value === "null" || value === "file://") return { kind: "opaque" };
  if (!value || value.length > MAX_ORIGIN_LENGTH) return { kind: "unknown" };
  try {
    const url = new URL(value);
    const isWeb = url.protocol === "http:" || url.protocol === "https:";
    // origin만 받는다. 경로, 쿼리, 계정 정보가 붙은 값은 버린다.
    if (!isWeb || url.origin !== value) return { kind: "unknown" };
    return { kind: "site", origin: url.origin };
  } catch {
    return { kind: "unknown" };
  }
};

/** 도착 화면 주소의 # 뒤를 읽는다. 이 값은 서버로 전송되지 않는다. */
export const parseArrivalHash = (hash: string): IArrival => {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const result = params.get("result");
  return {
    place: parsePlace(params.get("at")),
    result: result === "worked" || result === "blocked" ? result : undefined,
  };
};
