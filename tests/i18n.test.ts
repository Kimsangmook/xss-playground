import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import { SCENARIO_I18N, SCENARIOS } from "@/entities/scenario";
import { LOCALES } from "@/shared/config";
import {
  FILTER_LABELS,
  FLOW_LABELS,
  RENDER_CONTEXT_LABELS,
  SCENARIO_PRESETS,
  SIM_TEXT,
  toggleLabels,
  WINDOW_CAPTIONS,
} from "@/features/xss-simulation/model/constants";
import { PAYLOAD_PRESETS } from "@/features/xss-simulation/model/payloadPresets";
import { DICTIONARIES } from "@/shared/i18n";

const SRC = path.resolve(__dirname, "../src");

type TLeaves = Map<string, string>;

/** 중첩된 문구를 "home.threats[0].title" 같은 경로로 펼친다. */
const flatten = (value: unknown, at = "", out: TLeaves = new Map()) => {
  if (typeof value === "string") out.set(at, value);
  else if (Array.isArray(value))
    value.forEach((item, i) => flatten(item, `${at}[${i}]`, out));
  else if (value && typeof value === "object")
    Object.entries(value).forEach(([key, item]) =>
      flatten(item, at ? `${at}.${key}` : key, out)
    );
  return out;
};

const placeholders = (text: string) =>
  [...text.matchAll(/\{\w+\}/g)].map(match => match[0]).sort();

/** 네 언어의 키, 빈 문구, 자리표시자가 같은지 본다. */
const compare = (name: string, table: Record<string, unknown>) => {
  const base = flatten(table.ko);
  return LOCALES.flatMap(locale => {
    const own = flatten(table[locale]);
    const missing = [...base.keys()].filter(key => !own.has(key));
    const extra = [...own.keys()].filter(key => !base.has(key));
    const empty = [...own].filter(([, text]) => !text.trim()).map(([k]) => k);
    const mismatched = [...own]
      .filter(
        ([key, text]) =>
          base.has(key) &&
          placeholders(text).join() !== placeholders(base.get(key)!).join()
      )
      .map(([key]) => key);
    return [
      ...missing.map(key => `${name}.${locale}: ${key} 없음`),
      ...extra.map(key => `${name}.${locale}: ${key}는 ko에 없음`),
      ...empty.map(key => `${name}.${locale}: ${key} 비어 있음`),
      ...mismatched.map(key => `${name}.${locale}: ${key} 자리표시자 다름`),
    ];
  });
};

const listFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });

/** 정적 객체를 값으로 바꾼다. 문자열이 아닌 값은 "·"로만 남겨 키를 비교한다. */
const toValue = (node: ts.Expression): unknown => {
  if (ts.isAsExpression(node) || ts.isSatisfiesExpression(node))
    return toValue(node.expression);
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(toValue);
  if (ts.isObjectLiteralExpression(node))
    return Object.fromEntries(
      node.properties.map(property => [
        property.name?.getText().replace(/^["']|["']$/g, "") ??
          property.getText(),
        ts.isPropertyAssignment(property) ? toValue(property.initializer) : "·",
      ])
    );
  return "·";
};

/** 화면 파일 안에 { ko, en, ja, zh }로 직접 적은 문구 표를 찾는다. */
const inlineTables = (file: string) => {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true
  );
  const tables: [string, Record<string, unknown>][] = [];
  const visit = (node: ts.Node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const keys = node.properties.map(property => property.name?.getText());
      const isTable =
        keys.some(key => key === "ko" || key === "en") &&
        keys.every(key => LOCALES.includes(key as never));
      if (isTable) {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart());
        const at = `${path.relative(SRC, file)}:${line + 1}`;
        tables.push([at, toValue(node) as Record<string, unknown>]);
        return;
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  // hreflang 같은 언어 코드 목록은 문구가 아니다.
  return tables.filter(([, table]) =>
    [...flatten(table).values()].some(
      text => !/^[a-z]{2}([-_]\w+)?$/.test(text)
    )
  );
};

type TTable = [string, Record<string, unknown>];

/** 함수나 변수로 조립해 파일만 읽어서는 볼 수 없는 표. 값을 직접 가져와 검사한다. */
const ASSEMBLED: Record<string, TTable[]> = {
  "features/xss-simulation/model/constants.ts": [
    ["SIM_TEXT", { ...SIM_TEXT }],
    ...SCENARIO_PRESETS.map(({ label }): TTable => ["preset", label]),
    ...toggleLabels.map(([key, label]): TTable => [key, label]),
    ...[
      RENDER_CONTEXT_LABELS,
      FILTER_LABELS,
      WINDOW_CAPTIONS,
      FLOW_LABELS,
    ].flatMap(labels => Object.entries(labels)),
  ],
  "features/xss-simulation/model/payloadPresets.ts": PAYLOAD_PRESETS.flatMap(
    ({ id, label, result }): TTable[] => [
      [id, label],
      ...(result ? [[`${id}.result`, result] as TTable] : []),
    ]
  ),
  "shared/i18n/getDictionary.ts": [["dictionary", { ...DICTIONARIES }]],
};
const isAssembled = ([, table]: TTable) =>
  Object.values(table).some(value => value === "·");

const allTables = (): TTable[] => [
  ...Object.values(ASSEMBLED).flat(),
  ...Object.entries(SCENARIO_I18N).map(
    ([slug, table]): TTable => [slug, { ...table }]
  ),
  ...listFiles(SRC)
    .flatMap(inlineTables)
    .filter(table => !isAssembled(table)),
];

describe("다국어 문구", () => {
  it("공용 사전의 키와 자리표시자가 네 언어에서 같다", () => {
    expect(compare("dictionary", DICTIONARIES)).toEqual([]);
  });

  it("모든 시나리오에 네 언어 문구가 있다", () => {
    expect(Object.keys(SCENARIO_I18N).sort()).toEqual(
      SCENARIOS.map(({ slug }) => slug).sort()
    );
    expect(
      Object.entries(SCENARIO_I18N).flatMap(([slug, table]) =>
        compare(slug, table)
      )
    ).toEqual([]);
  });

  it("화면 파일에 적은 문구 표도 네 언어가 같다", () => {
    const tables = allTables();
    expect(tables.length).toBeGreaterThan(SCENARIOS.length + 10);
    expect(tables.flatMap(([at, table]) => compare(at, table))).toEqual([]);
  });

  it("파일만 읽어서 볼 수 없는 표는 모두 직접 검사한다", () => {
    // 시나리오 문구는 SCENARIO_I18N으로 검사한다.
    const files = listFiles(SRC)
      .filter(file => inlineTables(file).some(isAssembled))
      .map(file => path.relative(SRC, file))
      .filter(file => !file.startsWith("entities/scenario/i18n/"));
    expect(files.sort()).toEqual(Object.keys(ASSEMBLED).sort());
  });

  it("영어·일본어·중국어 문구에 한글이 남아 있지 않다", () => {
    const tables = allTables();
    const leftovers = tables.flatMap(([name, table]) =>
      LOCALES.filter(locale => locale !== "ko").flatMap(locale =>
        [...flatten(table[locale])]
          .filter(([, text]) => /[가-힣]/.test(text) && text !== "한국어")
          .map(([key, text]) => `${name}.${locale}.${key}: ${text}`)
      )
    );
    expect(leftovers).toEqual([]);
  });

  it("일본어·중국어 문구에 번역하지 않은 영어 문장이 없다", () => {
    const tables = allTables();
    // 코드, 주소, 문서 제목, 고유명사는 원문 그대로 쓴다.
    const isOriginal = (key: string, text: string) =>
      /payloads|references|links|code|keywords/i.test(key) ||
      /^(XSS Playground|DOM XSS)$/.test(text) ||
      /[<=({/]|https?:/.test(text);
    const untranslated = tables.flatMap(([name, table]) => {
      const english = flatten(table.en);
      return (["ja", "zh"] as const).flatMap(locale =>
        [...flatten(table[locale])]
          .filter(
            ([key, text]) =>
              english.get(key) === text &&
              /[a-z]{3,} [a-z]{3,}/i.test(text) &&
              !isOriginal(key, text)
          )
          .map(([key, text]) => `${name}.${locale}.${key}: ${text}`)
      );
    });
    expect(untranslated).toEqual([]);
  });

  it("aria-label을 화면 파일에 한 언어로 적지 않는다", () => {
    const hardcoded = listFiles(SRC)
      .filter(file => file.endsWith("x"))
      .filter(file =>
        /aria-label="[^"]*[A-Za-z가-힣]/.test(readFileSync(file, "utf8"))
      );
    expect(hardcoded).toEqual([]);
  });

  it("검사기가 누락과 자리표시자 차이를 잡는다", () => {
    const found = compare("예시", {
      ko: { a: "{n}초", b: "가" },
      en: { a: "sec", b: "" },
      ja: { a: "{n}秒" },
      zh: { a: "{n}秒", b: "一", c: "二" },
    });
    expect(found).toHaveLength(4);
  });
});
