import type { Locale } from "@/shared/config";

interface IScenarioNavI18n {
  breadcrumb: string;
  pager: string;
  previous: string;
  next: string;
  lab: string;
}

export const NAV_I18N: Record<Locale, IScenarioNavI18n> = {
  ko: {
    breadcrumb: "현재 위치",
    pager: "다른 시나리오",
    previous: "이전 시나리오",
    next: "다음 시나리오",
    lab: "이 화면에서 해 보기",
  },
  en: {
    breadcrumb: "Breadcrumb",
    pager: "Other scenarios",
    previous: "Previous scenario",
    next: "Next scenario",
    lab: "Try it on this page",
  },
  ja: {
    breadcrumb: "現在の場所",
    pager: "ほかのシナリオ",
    previous: "前のシナリオ",
    next: "次のシナリオ",
    lab: "このページで試す",
  },
  zh: {
    breadcrumb: "当前位置",
    pager: "其他场景",
    previous: "上一个场景",
    next: "下一个场景",
    lab: "在此页面尝试",
  },
};
