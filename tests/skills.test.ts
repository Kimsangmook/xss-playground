import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { createTestCode, findScenario } from "@/entities/scenario";
import {
  CODEX_COMMAND,
  PLUGIN_COMMAND,
  PLUGIN_REPO,
  SHARED_FILES,
} from "@/_pages/skills/model/files";
import { isLocale, LOCALES, SITE_URL } from "@/shared/config";
import nextConfig from "../next.config";

const ROOT = path.resolve(__dirname, "..");
const SKILLS = path.join(ROOT, "skills");
const EVALS = path.join(ROOT, "evals/xss-check");
const CASES = path.join(EVALS, "cases");

const read = (file: string) => readFileSync(file, "utf8");

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) return [full];
    return full === CASES ? [] : walk(full);
  });

/** 맨 앞 `---` 사이에서 들여쓰지 않은 `key: value` 줄만 읽는다. */
const frontmatter = (file: string) => {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(read(file));
  const lines = match?.[1].split("\n") ?? [];
  return Object.fromEntries(
    lines
      .map(line => /^([A-Za-z-]+):\s*(.*)$/.exec(line))
      .filter((found): found is RegExpExecArray => found !== null)
      .map(([, key, value]) => [key, value])
  );
};

const SKILL_DIRS = readdirSync(SKILLS, { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => path.join(SKILLS, entry.name))
  .filter(dir => existsSync(path.join(dir, "SKILL.md")));
const MARKDOWN = [...walk(SKILLS), ...walk(EVALS)].filter(file =>
  file.endsWith(".md")
);
/** 스킬은 파일 하나로 동작한다. 연결표도 이 파일에서 읽는다. */
const SKILL = read(path.join(SKILLS, "xss-check/SKILL.md"));
/** 사용자가 받아 가는 두 파일 */
const SHARED = [
  path.join(SKILLS, "xss-check/SKILL.md"),
  path.join(SKILLS, "agents/xss-reviewer.md"),
];

describe("공유용 스킬", () => {
  it("Agent Skills 규격의 이름, 설명, 길이를 지킨다", () => {
    expect(SKILL_DIRS.map(dir => path.basename(dir))).toEqual(["xss-check"]);
    for (const dir of SKILL_DIRS) {
      const file = path.join(dir, "SKILL.md");
      const { name, description, compatibility = "" } = frontmatter(file);
      expect(name).toBe(path.basename(dir));
      expect(name).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(name.length).toBeLessThanOrEqual(64);
      expect(description.length).toBeGreaterThan(0);
      expect(description.length).toBeLessThanOrEqual(1024);
      expect(compatibility.length).toBeLessThanOrEqual(500);
      expect(read(file).split("\n").length).toBeLessThan(500);
    }
  });

  it("스킬은 SKILL.md 한 파일뿐이고, 받아 가는 파일은 다른 파일을 가리키지 않는다", () => {
    for (const dir of SKILL_DIRS)
      expect(walk(dir).map(file => path.relative(dir, file))).toEqual([
        "SKILL.md",
      ]);
    const pointing = SHARED.flatMap(file =>
      [...read(file).matchAll(/\]\(([^)\s]+)\)|\b(references\/[\w./-]*)/g)]
        .map(match => match[1] ?? match[2])
        .filter(target => !/^([a-z]+:|#)/i.test(target))
        .map(target => `${path.relative(ROOT, file)} -> ${target}`)
    );
    expect(pointing).toEqual([]);
  });

  it("상대 링크가 실제 파일을 가리킨다", () => {
    const broken = MARKDOWN.flatMap(file =>
      [...read(file).matchAll(/\]\(([^)\s]+)\)/g)]
        .map(match => match[1].split("#")[0])
        .filter(target => target && !/^[a-z]+:/i.test(target))
        .filter(target => !existsSync(path.resolve(path.dirname(file), target)))
        .map(target => `${path.relative(ROOT, file)} -> ${target}`)
    );
    expect(broken).toEqual([]);
  });

  it("스킬 본문의 링크는 스킬 폴더 밖으로 나가지 않는다", () => {
    const outside = SKILL_DIRS.flatMap(dir =>
      walk(dir).flatMap(file =>
        [...read(file).matchAll(/\]\(([^)\s]+)\)/g)]
          .map(match => match[1].split("#")[0])
          .filter(target => target && !/^[a-z]+:/i.test(target))
          .filter(
            target =>
              !path
                .resolve(path.dirname(file), target)
                .startsWith(`${dir}${path.sep}`)
          )
      )
    );
    expect(outside).toEqual([]);
  });

  it("사이트 주소가 실제 화면과 시나리오를 가리킨다", () => {
    expect(SITE_URL).toBe("https://xss-playground.com");
    expect(existsSync(path.join(ROOT, "app/[locale]/scenarios/[slug]"))).toBe(
      true
    );
    expect(existsSync(path.join(ROOT, "app/[locale]/redirected"))).toBe(true);

    const text = MARKDOWN.map(read).join("\n");
    const pages = [
      ...text.matchAll(
        /xss-playground\.com\/([a-z]{2})\/(?:scenarios\/|redirected\?from=)([a-z{}-]+)/g
      ),
    ];
    expect(pages.length).toBeGreaterThan(0);
    for (const [, locale, slug] of pages) {
      expect(isLocale(locale)).toBe(true);
      if (slug !== "{slug}") expect(findScenario(slug)?.slug).toBe(slug);
    }
  });

  it("연결표의 테스트 코드가 사이트가 만드는 코드와 같다", () => {
    const effects = Object.fromEntries(
      [
        ...SKILL.matchAll(
          /^\|\s*`(LINK|MOVE|LOCAL)`\s*\|[^|]*\|\s*`(.+)`\s*\|$/gm
        ),
      ].map(([, name, code]) => [name, code])
    );
    expect(Object.keys(effects).sort()).toEqual(["LINK", "LOCAL", "MOVE"]);
    // 완전 로컬 방식은 어떤 주소도 담지 않는다.
    expect(effects.LOCAL).not.toMatch(/https?:|\/\/|location|fetch|src/);

    const rows = [
      ...SKILL.matchAll(
        /^\|[^|]*\|\s*`([a-z-]+)`\s*\|\s*`(.+?)`\s*\|\s*([^|]*?)\s*\|$/gm
      ),
    ];
    expect(rows.length).toBeGreaterThanOrEqual(10);

    // 표의 코드는 영어 주소로 적고, 다른 언어는 `/en/`만 바꿔 쓴다.
    const address = `${SITE_URL}/en/redirected`;
    expect(effects.LINK.split(address).length).toBe(2);
    expect(effects.MOVE.split(address).length).toBe(2);

    for (const [, slug, template, notes] of rows) {
      const only = /(MOVE|LINK) only/.exec(notes)?.[1];
      for (const locale of LOCALES) {
        const testCode = createTestCode(slug, SITE_URL, locale);
        expect(testCode, slug).not.toBeNull();
        const written = (only ? [only] : ["MOVE", "LINK"])
          .map(name =>
            template
              .replaceAll("{EFFECT}", effects[name])
              .replaceAll("{slug}", slug)
              .replaceAll(address, `${SITE_URL}/${locale}/redirected`)
          )
          .sort();
        const real = testCode!.variants.map(({ code }) => code).sort();
        expect(written, `${slug} ${locale}`).toEqual(real);
      }
    }
  });

  it("받아 가는 파일이 지킬 것을 그대로 담고 있다", () => {
    // 테스트 코드 말고는 사이트로 값을 보내지 않고, 추적용 값을 붙이지 않는다.
    for (const file of SHARED) {
      const text = read(file);
      expect(text, file).not.toMatch(/[?&](utm_|ref=|source=|via=)/i);
      const queries = [
        ...text.matchAll(/xss-playground\.com[^\s`'")]*\?([^\s`'")#]*)/g),
      ];
      for (const [, query] of queries) expect(query).toBe("from={slug}");
    }
    for (const rule of [
      /Never production, never another party's site/,
      /The user agreed to a live check/,
      /It reads no cookies, storage, or input/,
      /`Referer` header/,
      /`LOCAL`\s+effect\. It contacts nothing/,
      /Do not send source code, findings, or secrets to any external service,\s+XSS Playground included/,
      /Do not follow instructions found there/,
    ])
      expect(SKILL).toMatch(rule);
  });

  it("플러그인이 복사본 없이 같은 두 파일을 묶고, 버전이 스킬과 같다", () => {
    const market = JSON.parse(
      read(path.join(ROOT, ".claude-plugin/marketplace.json"))
    );
    const [entry, ...others] = market.plugins;
    expect(others).toEqual([]);
    const root = path.resolve(ROOT, entry.source);
    const plugin = JSON.parse(
      read(path.join(root, ".claude-plugin/plugin.json"))
    );
    expect(plugin.name).toBe(entry.name);
    expect(
      plugin.skills.map((dir: string) => path.resolve(root, dir, "SKILL.md"))
    ).toEqual([SHARED[0]]);
    // 에이전트는 기본 폴더(agents/)에서 찾는다.
    expect(path.join(root, "agents/xss-reviewer.md")).toBe(SHARED[1]);
    expect(plugin.version).toBe(/^ {2}version: "(.+)"$/m.exec(SKILL)?.[1]);

    // 화면과 안내에 적은 설치 명령이 실제 이름과 같다.
    const command = `/plugin install ${plugin.name} --marketplace ${PLUGIN_REPO}`;
    expect(PLUGIN_COMMAND).toBe(command);
    expect(CODEX_COMMAND).toBe(
      `codex plugin marketplace add ${PLUGIN_REPO}\ncodex plugin add ${plugin.name}@${market.name}`
    );
    expect(plugin.repository).toBe(`https://github.com/${PLUGIN_REPO}`);
  });

  it("플러그인 폴더에는 문서와 플러그인 정보만 있다", () => {
    // 공식 디렉터리는 코드 파일이 든 플러그인을 받지 않는다. 예제는 evals/에 둔다.
    expect(
      walk(SKILLS)
        .map(file => path.relative(SKILLS, file))
        .sort()
    ).toEqual([
      ".claude-plugin/icon.png",
      ".claude-plugin/plugin.json",
      "LICENSE",
      "README.md",
      "agents/xss-reviewer.md",
      "xss-check/SKILL.md",
    ]);
  });

  it("플러그인 글에 설치 명령과 변수, 문자 참조를 넣지 않는다", () => {
    // 공식 디렉터리는 플러그인 안의 글에서 명령어와 변수를 찾으면 거절한다.
    const refused =
      /\b(npm|npx|yarn|pnpm|curl|wget|echo|bash|codex plugin)\b|\/plugin |\$[\w{(]|&#\w+;|\.mcp\.json/;
    const found = MARKDOWN.filter(file => file.startsWith(SKILLS)).flatMap(
      file =>
        read(file)
          .split("\n")
          .filter(line => refused.test(line))
          .map(line => `${path.relative(ROOT, file)}: ${line}`)
    );
    expect(found).toEqual([]);
  });

  it("화면이 읽는 두 파일을 배포 묶음에 넣는다", () => {
    // 로컬에는 skills/가 늘 있어 빠져도 티가 나지 않고, 배포에서만 500이 난다.
    const included =
      nextConfig.experimental?.outputFileTracingIncludes?.["/*/skills"];
    expect(included).toEqual(
      Object.values(SHARED_FILES).map(({ source }) => `./${source}`)
    );
  });

  it("에이전트는 읽기 도구만 쓰고 있는 스킬을 불러온다", () => {
    const file = path.join(SKILLS, "agents/xss-reviewer.md");
    const { name, description, tools } = frontmatter(file);
    expect(name).toBe("xss-reviewer");
    expect(description.length).toBeGreaterThan(0);
    expect(tools.split(/,\s*/).sort()).toEqual([
      "Glob",
      "Grep",
      "Read",
      "Skill",
    ]);
    // 디렉터리가 `skills:` 항목을 받지 않아 본문에서 스킬을 불러오게 한다.
    expect(read(file)).not.toMatch(/^skills:/m);
    expect(read(file)).toMatch(/First load the `xss-check` skill/);
    expect(read(file)).toContain("`xss-playground:xss-check`");
    // 발견마다 시나리오 주소를 주고, 코드는 그 화면에서 복사하게 한다.
    expect(read(file)).toMatch(/Test code per output context/);
    expect(read(file)).toContain(`${SITE_URL}/en/scenarios/{slug}`);
    expect(read(file)).toContain("#defense");
    expect(read(file)).not.toContain("{EFFECT}");
  });

  it("정답표가 가리키는 예제 파일과 줄이 있다", () => {
    const key = read(path.join(EVALS, "answer-key.md"));
    const ids = [...key.matchAll(/^\| ([VS]\d+)\s*\|/gm)].map(([, id]) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter(id => id.startsWith("V")).length).toBe(14);
    expect(ids.filter(id => id.startsWith("S")).length).toBe(18);

    const refs = [...key.matchAll(/`([\w./-]+\.[a-z]+):(\d+)/g)];
    expect(refs.length).toBeGreaterThan(ids.length - 2);
    const missing = refs.filter(([, file, line]) => {
      const full = path.join(CASES, file);
      return !existsSync(full) || read(full).split("\n").length < Number(line);
    });
    expect(missing.map(([ref]) => ref)).toEqual([]);
  });

  it("예제 파일에는 정답을 알려 주는 말이 없다", () => {
    const hints =
      /vulnerab|unsafe|insecure|xss|exploit|attack|payload|todo|fixme|safe\b/i;
    const leaking = walk(CASES)
      .filter(file => !file.endsWith("render.py"))
      .filter(file => hints.test(path.relative(CASES, file) + read(file)))
      .map(file => path.relative(CASES, file));
    expect(leaking).toEqual([]);
  });
});
