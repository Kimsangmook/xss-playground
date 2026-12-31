import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SIM_TEXT } from "@/features/xss-simulation/i18n";
import { buildPage } from "@/features/xss-simulation/lib/buildPage";
import {
  MAX_DETAIL,
  MAX_EVENTS,
  RUNNER_CSP,
  RUNNER_SANDBOX,
  SHELL_DOCUMENT,
  SHELL_HEADERS,
  strictCsp,
} from "@/features/xss-simulation/lib/harness";
import {
  appendEvent,
  deriveVerdict,
  parseFrameMessage,
} from "@/features/xss-simulation/lib/protocol";
import { FAKE_SECRETS, PRESETS } from "@/features/xss-simulation/model/presets";
import type {
  ISimEvent,
  ISimSettings,
  TContext,
  TFlow,
} from "@/features/xss-simulation/model/types";

const FEATURE = path.resolve(__dirname, "../src/features/xss-simulation");
const OPTIONS = {
  locale: "ko",
  text: SIM_TEXT.ko.page,
  key: "sim_test",
  nonce: "n0nce",
};
const build = (payload: string, settings: ISimSettings) =>
  buildPage(payload, settings, OPTIONS);
const marked = (payload: string, settings: ISimSettings) =>
  build(payload, settings)
    .source.filter(segment => segment.mark)
    .map(segment => segment.text)
    .join("");

const FLOWS: TFlow[] = ["stored", "reflected", "dom", "message"];
const CONTEXTS: TContext[] = ["html", "attr", "textarea", "script", "href"];

describe("시뮬레이터 격리", () => {
  it("sandbox는 스크립트 실행만 허용한다", () => {
    expect(RUNNER_SANDBOX).toBe("allow-scripts");
    const sources = readdirSync(path.join(FEATURE, "ui"))
      .filter(file => file.endsWith(".tsx"))
      .map(file => readFileSync(path.join(FEATURE, "ui", file), "utf8"))
      .join("\n");
    // 화면의 iframe은 정해 둔 sandbox 값만 쓴다.
    expect(sources.match(/sandbox=/g)).toEqual(["sandbox="]);
    expect(sources).toContain("sandbox={RUNNER_SANDBOX}");
    expect(sources).not.toMatch(
      /allow-same-origin|allow-top-navigation|allow-popups|allow-forms|allow-downloads/
    );
  });

  it("CSP는 모든 요청을 막고 인라인 스크립트만 허용한다", () => {
    for (const csp of [RUNNER_CSP, strictCsp("abc")]) {
      expect(csp).toContain("default-src 'none'");
      expect(csp).toContain("base-uri 'none'");
      expect(csp).toContain("form-action 'none'");
      // 바깥 주소나 와일드카드를 허용하지 않는다.
      expect(csp).not.toMatch(/https?:|\*|data:|blob:|'self'/);
    }
    expect(strictCsp("abc")).not.toContain("unsafe-inline' 'unsafe-eval");
    expect(strictCsp("abc")).toContain("script-src 'nonce-abc'");
  });

  it("바깥 문서는 고정된 내용이고, 우리 화면과만 주고받는다", () => {
    expect(SHELL_DOCUMENT.match(/<\/script>/g)).toHaveLength(1);
    expect(SHELL_DOCUMENT.indexOf("Content-Security-Policy")).toBeLessThan(
      SHELL_DOCUMENT.indexOf("<script>")
    );
    expect(SHELL_DOCUMENT).toContain(RUNNER_CSP);
    // 실행할 문서는 우리 origin에서만 받고, 결과도 우리 origin으로만 보낸다.
    expect(SHELL_DOCUMENT).toContain("if (event.origin !== home) return;");
    expect(SHELL_DOCUMENT).toContain("postMessage(message, home)");
  });

  it("바깥 문서를 직접 열거나 다른 사이트에 넣어도 권한이 없다", () => {
    expect(SHELL_HEADERS["Content-Security-Policy"].split("; ")).toEqual([
      ...RUNNER_CSP.split("; "),
      "sandbox allow-scripts",
      "frame-ancestors 'self'",
    ]);
  });

  it("가짜 페이지는 CSP와 하네스가 입력보다 먼저 온다", () => {
    for (const flow of FLOWS) {
      for (const context of CONTEXTS) {
        const payload = `<img src=x onerror=PWN>"';</script></textarea>`;
        const { html } = build(payload, { flow, context, defense: "none" });
        const csp = html.indexOf("Content-Security-Policy");
        const harness = html.indexOf("<script>");
        const body = html.indexOf("<body>");
        expect(csp).toBeGreaterThan(0);
        expect(csp).toBeLessThan(harness);
        expect(harness).toBeLessThan(body);
        // 입력은 하네스 설정 안에서는 꺾쇠가 바뀐 JSON 값이다.
        expect(html.slice(harness, body)).not.toContain("onerror=PWN>");
      }
    }
  });

  it("보여 주는 비밀값과 보내는 곳은 가짜다", () => {
    expect(FAKE_SECRETS.cookie).toContain("FAKE");
    expect(FAKE_SECRETS.storage.token).toContain("FAKE");
    const hosts = PRESETS.flatMap(preset =>
      [...preset.payload.matchAll(/https?:\/\/([^/"']+)/g)].map(
        match => match[1]
      )
    );
    expect(hosts.length).toBeGreaterThan(0);
    // .example은 실제로 쓰이지 않는 예약 도메인이다.
    expect(hosts.filter(host => !host.endsWith(".example"))).toEqual([]);
  });

  it("주소나 저장소에서 코드를 읽어 자동으로 실행하지 않는다", () => {
    const ui = readdirSync(path.join(FEATURE, "ui"))
      .filter(file => file.endsWith(".tsx"))
      .map(file => readFileSync(path.join(FEATURE, "ui", file), "utf8"))
      .join("\n");
    expect(ui).not.toMatch(
      /useSearchParams|location\.(search|hash|href)|localStorage|sessionStorage/
    );
  });
});

describe("시뮬레이터 페이지 만들기", () => {
  it("예시는 이름이 겹치지 않고 모든 설정 값을 쓴다", () => {
    expect(new Set(PRESETS.map(preset => preset.id)).size).toBe(PRESETS.length);
    expect(new Set(PRESETS.map(preset => preset.flow))).toEqual(new Set(FLOWS));
    expect(new Set(PRESETS.map(preset => preset.context))).toEqual(
      new Set(CONTEXTS)
    );
  });

  it("방어가 없으면 입력이 그대로 들어간다", () => {
    for (const preset of PRESETS.filter(item => item.defense === "none")) {
      const plan = build(preset.payload, preset);
      if (preset.flow === "stored" || preset.flow === "reflected") {
        expect(marked(preset.payload, preset)).toBe(preset.payload);
      }
      // 화면의 소스는 실행하는 문서에 그대로 들어 있다.
      expect(plan.html).toContain(
        plan.source.map(segment => segment.text).join("")
      );
    }
  });

  it("이스케이프는 자리에 맞게 인코딩한다", () => {
    const payload = `"><script>alert(1)</script>'&`;
    for (const flow of ["stored", "reflected"] as const) {
      for (const context of ["html", "attr", "textarea"] as const) {
        const value = marked(payload, { flow, context, defense: "escape" });
        expect(value).not.toMatch(/[<>"']/);
      }
      const script = marked(`";alert(1);//</script>`, {
        flow,
        context: "script",
        defense: "escape",
      });
      expect(script).not.toContain("<");
      expect(JSON.parse(script)).toBe(`";alert(1);//</script>`);
      expect(
        marked("javascript:alert(1)", {
          flow,
          context: "href",
          defense: "escape",
        })
      ).toBe("#");
      expect(
        marked(`https://a.example/?q="x"`, {
          flow,
          context: "href",
          defense: "escape",
        })
      ).toBe("https://a.example/?q=&quot;x&quot;");
    }
  });

  it("브라우저 경로의 이스케이프는 HTML을 해석하는 API를 쓰지 않는다", () => {
    for (const flow of ["dom", "message"] as const) {
      for (const context of CONTEXTS) {
        const source = (defense: "none" | "escape") =>
          build("x", { flow, context, defense })
            .source.map(segment => segment.text)
            .join("");
        expect(source("escape")).not.toMatch(/innerHTML|eval\(/);
        if (context !== "href")
          expect(source("none")).toMatch(/innerHTML|eval\(/);
      }
    }
  });

  it("script 제거는 한 번만 지워 우회된다", () => {
    const bypass = PRESETS.find(preset => preset.id === "filter-bypass")!;
    expect(marked(bypass.payload, bypass)).toBe(
      '<script>alert("XSS")</script>'
    );
  });

  it("CSP 방어는 페이지의 script에만 nonce를 준다", () => {
    const { html, source } = build("<script>alert(1)</script>", {
      flow: "stored",
      context: "script",
      defense: "csp",
    });
    expect(html).toContain(strictCsp(OPTIONS.nonce));
    expect(source[0].text).toContain(`<script nonce="${OPTIONS.nonce}">`);
    expect(source[1].text).toBe("<script>alert(1)</script>");
  });

  it("경로마다 값이 들어오는 곳이 다르다", () => {
    const payload = "<b>x</b>";
    const plan = (flow: TFlow) =>
      build(payload, { flow, context: "html", defense: "none" });
    expect(plan("stored").url).toBe("https://shop.example/posts/42");
    expect(plan("reflected").url).toContain(
      `?q=${encodeURIComponent(payload)}`
    );
    expect(plan("dom").url).toContain(`#${encodeURIComponent(payload)}`);
    expect(plan("dom").html).not.toContain(`<main>\n${payload}`);
    expect(plan("dom").message).toBeNull();
    expect(plan("message").message).toBe(payload);
  });
});

describe("시뮬레이터 메시지", () => {
  const KEY = "sim_test";

  it("정해진 모양이 아니면 버린다", () => {
    for (const data of [
      null,
      "exec",
      42,
      [],
      { kind: "exec" },
      { sim: "other", kind: "exec", detail: "x" },
      { sim: KEY, kind: "verdict", detail: "executed" },
      { sim: KEY, kind: "__proto__", detail: "x" },
      { sim: KEY },
    ]) {
      expect(parseFrameMessage(data, KEY)).toBeNull();
    }
  });

  it("글자는 길이를 자르고 글자가 아니면 비운다", () => {
    const long = parseFrameMessage(
      { sim: KEY, kind: "dialog", detail: "x".repeat(5000) },
      KEY
    );
    expect(long).toMatchObject({ type: "event", kind: "dialog" });
    expect(long?.type === "event" && long.detail.length).toBe(MAX_DETAIL);
    expect(
      parseFrameMessage({ sim: KEY, kind: "exec", detail: { html: 1 } }, KEY)
    ).toEqual({ type: "event", kind: "exec", detail: "" });
    expect(
      parseFrameMessage({ sim: KEY, kind: "facts", asText: "yes" }, KEY)
    ).toEqual({ type: "facts", asText: false, armed: false });
  });

  it("로그는 정한 수를 넘지 않고 같은 줄은 합친다", () => {
    let events: ISimEvent[] = [];
    for (let i = 0; i < MAX_EVENTS * 3; i += 1) {
      events = appendEvent(events, "dialog", `alert(${i})`);
    }
    expect(events).toHaveLength(MAX_EVENTS);
    const full = events;
    expect(appendEvent(full, "exec", "more")).toBe(full);

    let same: ISimEvent[] = [];
    for (let i = 0; i < 5; i += 1) same = appendEvent(same, "exec", "<script>");
    expect(same).toEqual([{ kind: "exec", detail: "<script>", count: 5 }]);
  });

  it("관찰한 일로만 결과를 정한다", () => {
    const event = (kind: ISimEvent["kind"]): ISimEvent => ({
      kind,
      detail: "",
      count: 1,
    });
    const text = { asText: true, armed: false };
    expect(deriveVerdict([], null)).toBe("running");
    expect(deriveVerdict([], text)).toBe("text");
    expect(deriveVerdict([], { asText: false, armed: false })).toBe("inert");
    expect(deriveVerdict([], { asText: true, armed: true })).toBe("armed");
    expect(deriveVerdict([event("csp")], text)).toBe("blocked");
    expect(deriveVerdict([event("navigate")], null)).toBe("blocked");
    expect(deriveVerdict([event("csp"), event("exec")], text)).toBe("executed");
    // 막힌 요청, 받은 메시지, 오류만으로는 실행됐다고 하지 않는다.
    expect(
      deriveVerdict([event("request"), event("message"), event("error")], text)
    ).toBe("text");
  });
});
