import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { createTestCode, findScenario } from "@/entities/scenario";
import { isLocale, SITE_URL } from "@/shared/config";

const ROOT = path.resolve(__dirname, "..");
const SKILLS = path.join(ROOT, "skills");
const CASES = path.join(SKILLS, "evals/xss-check/cases");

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
const MARKDOWN = walk(SKILLS).filter(file => file.endsWith(".md"));
const LIVE_CHECK = read(
  path.join(SKILLS, "xss-check/references/live-check.md")
);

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
        ...LIVE_CHECK.matchAll(
          /^\|\s*`(LINK|MOVE|LOCAL)`\s*\|[^|]*\|\s*`(.+)`\s*\|$/gm
        ),
      ].map(([, name, code]) => [name, code])
    );
    expect(Object.keys(effects).sort()).toEqual(["LINK", "LOCAL", "MOVE"]);
    // 완전 로컬 방식은 어떤 주소도 담지 않는다.
    expect(effects.LOCAL).not.toMatch(/https?:|\/\/|location|fetch|src/);

    const rows = [
      ...LIVE_CHECK.matchAll(
        /^\|[^|]*\|\s*`([a-z-]+)`\s*\|\s*`(.+?)`\s*\|\s*([^|]*?)\s*\|$/gm
      ),
    ];
    expect(rows.length).toBeGreaterThanOrEqual(10);

    for (const [, slug, template, notes] of rows) {
      const testCode = createTestCode(slug, SITE_URL, "en");
      expect(testCode, slug).not.toBeNull();
      const only = /(MOVE|LINK) only/.exec(notes)?.[1];
      const written = (only ? [only] : ["MOVE", "LINK"])
        .map(name =>
          template.replace("{EFFECT}", effects[name]).replaceAll("{slug}", slug)
        )
        .sort();
      const real = testCode!.variants.map(({ code }) => code).sort();
      expect(written, slug).toEqual(real);
    }
  });

  it("에이전트는 읽기 도구만 쓰고 있는 스킬을 불러온다", () => {
    const file = path.join(SKILLS, "agents/xss-reviewer.md");
    const { name, description, tools } = frontmatter(file);
    expect(name).toBe("xss-reviewer");
    expect(description.length).toBeGreaterThan(0);
    expect(tools.split(/,\s*/).sort()).toEqual(["Glob", "Grep", "Read"]);
    const preloaded = /^skills:\n((?:\s+- .+\n)+)/m.exec(read(file))?.[1] ?? "";
    expect(preloaded.trim().split("\n")).toEqual(["- xss-check"]);
  });

  it("정답표가 가리키는 예제 파일과 줄이 있다", () => {
    const key = read(path.join(SKILLS, "evals/xss-check/answer-key.md"));
    const ids = [...key.matchAll(/^\| ([VS]\d+)\s*\|/gm)].map(([, id]) => id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter(id => id.startsWith("V")).length).toBe(10);
    expect(ids.filter(id => id.startsWith("S")).length).toBe(14);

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
