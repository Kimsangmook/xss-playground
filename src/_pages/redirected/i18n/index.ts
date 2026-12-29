import type { Locale } from "@/shared/config";

export interface IRedirectedI18n {
  title: string;
  summary: string;
  reached: string;
  from: string;
  surface: string;
  empty: string;
  backHome: string;
  backScenario: string;
  note: string;
}

export const I18N: Record<Locale, IRedirectedI18n> = {
  ko: {
    title: "리다이렉트 테스트 도착 페이지",
    summary:
      "top.location, delayed attack, chained attack 시나리오가 외부 example.com 대신 도착하는 안전한 내부 테스트 페이지입니다.",
    reached: "도착 확인",
    from: "시나리오",
    surface: "표면",
    empty: "(없음)",
    backHome: "홈으로 돌아가기",
    backScenario: "시나리오로 돌아가기",
    note: "이 페이지는 내부 도착 지점입니다. 리다이렉트에 관한 브라우저 동작은 시나리오를 실행한 창에서 확인하세요.",
  },
  en: {
    title: "Redirect Test Target",
    summary:
      "A safe internal target for top.location, delayed attack, and chained attack scenarios instead of external example.com.",
    reached: "Target reached",
    from: "Scenario",
    surface: "Surface",
    empty: "(empty)",
    backHome: "Back home",
    backScenario: "Back to scenario",
    note: "This is the internal destination. Check the window where you ran the scenario to see how your browser handled the navigation.",
  },
  ja: {
    title: "Redirect Test Target",
    summary:
      "top.location、delayed attack、chained attack が外部 example.com の代わりに到達する安全な内部ページです。",
    reached: "到達確認",
    from: "Scenario",
    surface: "Surface",
    empty: "(なし)",
    backHome: "ホームへ戻る",
    backScenario: "シナリオへ戻る",
    note: "ここは内部の到着ページです。ブラウザーがページ遷移をどう扱ったかは、シナリオを実行したウィンドウで確認してください。",
  },
  zh: {
    title: "Redirect Test Target",
    summary:
      "top.location、delayed attack、chained attack 场景会到达此安全内部页面，而不是外部 example.com。",
    reached: "已到达",
    from: "场景",
    surface: "表面",
    empty: "(空)",
    backHome: "返回首页",
    backScenario: "返回场景",
    note: "这是内部目标页面。请在运行场景的窗口中检查浏览器如何处理页面跳转。",
  },
};
