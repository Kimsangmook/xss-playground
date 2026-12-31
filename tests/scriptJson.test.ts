import { describe, expect, it } from "vitest";
import { toScriptJson } from "@/shared/lib";

describe("script 태그에 넣는 JSON", () => {
  it("값에 태그가 있어도 script 블록을 닫지 못하고, 읽으면 같은 값이다", () => {
    const data = { name: "</script><script>alert(1)</script><!--" };
    const json = toScriptJson(data);
    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual(data);
  });
});
