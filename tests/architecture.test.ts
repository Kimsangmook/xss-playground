import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { describe, expect, it } from "vitest";

/** 폴더 규칙은 docs/architecture.md에 있다. */
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
/** 위에서 아래 순서. 위층만 아래층을 가져올 수 있다. */
const LAYERS = [
  "_app",
  "_pages",
  "widgets",
  "features",
  "entities",
  "shared",
] as const;
/** 조각(slice) 없이 묶음(segment)으로 바로 나뉘는 층 */
const SEGMENT_ONLY = new Set<string>(["_app", "shared"]);
const ROUTE_OPTIONS = /^(dynamic|dynamicParams|revalidate|runtime)$/;

const listFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });

const parse = (file: string) =>
  ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true
  );

/** import, export from, import()가 가리키는 경로를 모두 모은다. */
const getSpecifiers = (file: string) => {
  const found: string[] = [];
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      found.push(node.moduleSpecifier.text);
    }
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      found.push(node.arguments[0].text);
    }
    ts.forEachChild(node, visit);
  };
  visit(parse(file));
  return found;
};

const checkImport = (file: string, specifier: string): string | null => {
  const isAlias = specifier.startsWith("@/");
  if (!isAlias && !specifier.startsWith(".")) return null;

  const target = isAlias
    ? path.join(SRC, specifier.slice(2))
    : path.resolve(path.dirname(file), specifier);
  const toSrc = path.relative(SRC, target);
  if (toSrc.startsWith("..")) return "src 밖의 파일을 가져온다";

  const [fromLayer, fromSlice] = path.relative(SRC, file).split(path.sep);
  const [toLayer, toSlice, ...inside] = toSrc.split(path.sep);
  const from = LAYERS.indexOf(fromLayer as (typeof LAYERS)[number]);
  const to = LAYERS.indexOf(toLayer as (typeof LAYERS)[number]);
  if (to < 0) return `알 수 없는 층 ${toLayer}`;

  const isSameSlice = from === to && fromSlice === toSlice;
  if (isSameSlice)
    return isAlias ? "같은 조각 안에서는 상대 경로를 쓴다" : null;
  if (to < from) return "위층을 가져온다";
  if (from === to && !SEGMENT_ONLY.has(fromLayer)) {
    return "같은 층의 다른 조각을 가져온다";
  }
  if (fromLayer === "_app" && toLayer === "_app") return null;
  if (!isAlias) return "다른 조각은 @/ 경로로 가져온다";
  if (inside.length > 0) return "조각의 index를 거치지 않는다";
  return null;
};

describe("광고", () => {
  it("홈과 시나리오 상세에만 둔다", () => {
    const users = listFiles(SRC)
      .filter(file => readFileSync(file, "utf8").includes("<AdSlot"))
      .map(file => path.relative(SRC, file));
    expect(users.sort()).toEqual([
      "_pages/home/ui/HomePage.tsx",
      "_pages/scenario/ui/ScenarioContent.tsx",
    ]);
  });
});

describe("FSD 폴더 규칙", () => {
  it("src 바로 아래에는 정한 층만 둔다", () => {
    expect(readdirSync(SRC).filter(name => !name.startsWith("."))).toSatisfy(
      (names: string[]) => names.every(name => LAYERS.includes(name as never))
    );
  });

  it("아래층만, 공개 창구로만 가져온다", () => {
    const violations = listFiles(SRC).flatMap(file =>
      getSpecifiers(file).flatMap(specifier => {
        const reason = checkImport(file, specifier);
        return reason
          ? [`${path.relative(ROOT, file)} → ${specifier}: ${reason}`]
          : [];
      })
    );
    expect(violations).toEqual([]);
  });

  it("검사기가 잘못된 import를 실제로 잡는다", () => {
    const feature = path.join(SRC, "features/copy-code/ui/Example.tsx");
    expect(checkImport(feature, "@/_pages/home")).toContain("위층");
    expect(checkImport(feature, "@/features/preview-input")).toContain(
      "같은 층"
    );
    expect(checkImport(feature, "@/entities/scenario/lib/embedCode")).toContain(
      "index"
    );
    expect(checkImport(feature, "../../../entities/scenario")).toContain("@/");
    expect(checkImport(feature, "@/entities/scenario")).toBeNull();
    expect(checkImport(feature, "react")).toBeNull();
  });

  it("조각과 shared 묶음마다 index가 있다", () => {
    const missing = LAYERS.filter(layer => layer !== "_app").flatMap(layer =>
      readdirSync(path.join(SRC, layer), { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => path.join(SRC, layer, entry.name))
        .filter(dir => !existsSync(path.join(dir, "index.ts")))
        .map(dir => path.relative(ROOT, dir))
    );
    expect(missing).toEqual([]);
  });

  it("app 폴더는 화면을 주소에 다시 내보내기만 한다", () => {
    const violations = listFiles(path.join(ROOT, "app")).flatMap(file =>
      parse(file)
        .statements.filter(statement => {
          if (ts.isExportDeclaration(statement) && statement.moduleSpecifier) {
            const { text } = statement.moduleSpecifier as ts.StringLiteral;
            return !/^@\/(_pages|_app)\/[\w-]+$/.test(text);
          }
          return !(
            ts.isVariableStatement(statement) &&
            statement.declarationList.declarations.every(({ name }) =>
              ROUTE_OPTIONS.test(name.getText())
            )
          );
        })
        .map(node => `${path.relative(ROOT, file)}: ${node.getText()}`)
    );
    expect(violations).toEqual([]);
  });
});
