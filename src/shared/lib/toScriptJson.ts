/**
 * script 태그 안에 넣을 JSON. JSON.stringify는 `</script>`를 그대로 두므로,
 * 값이 태그를 닫지 못하게 꺾쇠를 바꾼다. JSON으로 읽으면 같은 값이다.
 */
export const toScriptJson = (value: unknown) =>
  JSON.stringify(value).replace(/</g, "\\u003c");
