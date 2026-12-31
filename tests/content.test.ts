import { describe, expect, it } from "vitest";
import { BYPASSES, OUTPUTS } from "@/_pages/defense/model/samples";
import { I18N as LEARN } from "@/_pages/learn/i18n";
import { SURFACE_SCENARIOS } from "@/_pages/learn/model/surfaceScenarios";
import {
  DEFENSE_TOPICS,
  findScenario,
  getDefenseScenarios,
  getDefenseTopic,
  getScenarioI18n,
  SCENARIOS,
} from "@/entities/scenario";
import { LOCALES } from "@/shared/config";

describe("막는 법", () => {
  it("모든 시나리오에 네 언어로 두 문장 이상 있다", () => {
    const thin = SCENARIOS.flatMap(({ slug }) =>
      LOCALES.filter(locale => {
        const defense = getScenarioI18n(locale, slug)?.defense ?? [];
        return defense.length < 2 || defense.some(text => !text.trim());
      }).map(locale => `${slug}.${locale}`)
    );
    expect(thin).toEqual([]);
  });

  it("같은 문장을 해설과 막는 법 두 곳에 두지 않는다", () => {
    const repeated = SCENARIOS.flatMap(({ slug }) =>
      LOCALES.flatMap(locale => {
        const text = getScenarioI18n(locale, slug);
        const elsewhere = [
          ...(text?.explanation ?? []),
          ...(text?.checks ?? []),
        ];
        return (text?.defense ?? [])
          .filter(item => elsewhere.includes(item))
          .map(item => `${slug}.${locale}: ${item}`);
      })
    );
    expect(repeated).toEqual([]);
  });
});

describe("학습 노트", () => {
  it("공격면마다 실제로 있는 시나리오를 잇는다", () => {
    LOCALES.forEach(locale =>
      expect(SURFACE_SCENARIOS).toHaveLength(
        LEARN[locale].surfaces.items.length
      )
    );
    SURFACE_SCENARIOS.forEach(slugs => {
      expect(slugs.length).toBeGreaterThan(0);
      slugs.forEach(slug => expect(findScenario(slug)?.slug).toBe(slug));
    });
  });

  it("참고 자료 주소가 겹치지 않는다", () => {
    LOCALES.forEach(locale => {
      const hrefs = LEARN[locale].references.links.map(({ href }) => href);
      expect(new Set(hrefs).size).toBe(hrefs.length);
    });
  });
});

describe("방어 방법 화면", () => {
  it("모든 시나리오가 구역 하나로 이어지고, 없는 시나리오를 잇지 않는다", () => {
    const missing = SCENARIOS.filter(({ slug }) => !getDefenseTopic(slug));
    expect(missing.map(({ slug }) => slug)).toEqual([]);
    const linked = DEFENSE_TOPICS.flatMap(getDefenseScenarios);
    expect(linked.sort()).toEqual(SCENARIOS.map(({ slug }) => slug).sort());
  });

  it("출력 위치마다 다시 확인할 시나리오가 있다", () => {
    OUTPUTS.forEach(output =>
      expect(getDefenseScenarios(output).length).toBeGreaterThan(0)
    );
  });

  it("sanitize 주의점이 실제로 있는 시나리오를 잇는다", () => {
    BYPASSES.flatMap(({ scenarios }) => [...scenarios]).forEach(slug =>
      expect(findScenario(slug)?.slug).toBe(slug)
    );
  });
});
