import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: {
    pollute10: string;
    pollute100: string;
    trap: string;
    clearLog: string;
  };
  log: {
    polluting: string;
    done: string;
    intercepted: string;
    trapNote: string;
  };
  explanation: string[];
}

const ko: IPageText = {
  title: "history.pushState 오염",
  summary:
    "iframe의 기록 항목이 부모 탭의 뒤로가기에 영향을 주는 상황을 시뮬레이션합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    pollute10: "기록 10개 추가 미리보기",
    pollute100: "기록 100개 추가 미리보기",
    trap: "뒤로가기 트랩 미리보기",
    clearLog: "로그 초기화",
  },
  log: {
    polluting: "모의 pushState: 기록 {count}개 추가",
    done: "모의 결과: 부모 탭에서 뒤로가기를 누르면 iframe 기록을 거칩니다.",
    intercepted: "모의 popstate → 기록 추가",
    trapNote: "모의 결과: 뒤로가기 직후 새 기록이 생깁니다.",
  },
  explanation: [
    "iframe 의 pushState 는 자기 origin URL 만 변경하지만, 부모 탭의 뒤로가기 동작에 누적됩니다. 사용자가 서비스의 이전 화면으로 돌아가려고 뒤로가기를 눌러도 iframe history 만 돌아가게 될 수 있습니다.",
    "공격 가치는 annoyance / 사용자가 사이트를 떠나지 못하게 가두는 용도입니다.",
    'sandbox 빈 값(<code>sandbox=""</code>) 이면 JS 가 막혀 이 공격도 차단됩니다. <code>allow-scripts</code> 만 줘도 history API 자체는 자유롭게 호출됩니다.',
  ],
};

const en: IPageText = {
  title: "history.pushState pollution",
  summary:
    "Simulate how iframe history entries can affect the parent tab’s back navigation.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    pollute10: "Preview adding 10 entries",
    pollute100: "Preview adding 100 entries",
    trap: "Preview back-button trap",
    clearLog: "Clear log",
  },
  log: {
    polluting: "Simulated pushState: add {count} history entries",
    done: "Simulated result: back navigation traverses the iframe history.",
    intercepted: "Simulated popstate → add a history entry",
    trapNote: "Simulated result: a new history entry appears after going back.",
  },
  explanation: [
    "iframe pushState only changes its own URL, but those entries pile up on the parent tab's back stack. The user trying to return to a previous service page may only loop through iframe history.",
    "Attack value is mostly annoyance / trapping the user on the site.",
    'With <code>sandbox=""</code> (empty), JS is blocked and so is this attack. With just <code>allow-scripts</code>, the history API is freely callable.',
  ],
};

const ja: IPageText = {
  title: "history.pushState 汚染",
  summary:
    "iframe の履歴が親タブの戻る操作に及ぼす影響をシミュレーションします。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    pollute10: "履歴 10 件の追加をプレビュー",
    pollute100: "履歴 100 件の追加をプレビュー",
    trap: "戻る操作のトラップをプレビュー",
    clearLog: "ログをクリア",
  },
  log: {
    polluting: "模擬 pushState: 履歴を {count} 件追加",
    done: "模擬結果: 親タブの戻る操作が iframe の履歴をたどります。",
    intercepted: "模擬 popstate → 履歴を追加",
    trapNote: "模擬結果: 戻る操作の直後に履歴が追加されます。",
  },
  explanation: [
    "iframe の pushState は自分の origin URL だけを変えますが、その entry は親タブの back stack に積まれます。ユーザーが前のサービス画面へ戻ろうとしても iframe history を巡回することがあります。",
    "攻撃価値は主に annoyance / ユーザーをページに閉じ込める用途です。",
    '<code>sandbox=""</code> なら JS がブロックされ、この攻撃も止まります。<code>allow-scripts</code> だけでは history API は自由に呼べます。',
  ],
};

const zh: IPageText = {
  title: "history.pushState 污染",
  summary: "模拟 iframe 历史记录对父标签页后退操作的影响。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    pollute10: "预览添加 10 条记录",
    pollute100: "预览添加 100 条记录",
    trap: "预览后退陷阱",
    clearLog: "清空日志",
  },
  log: {
    polluting: "模拟 pushState: 添加 {count} 条历史记录",
    done: "模拟结果: 后退操作会经过 iframe 的历史记录。",
    intercepted: "模拟 popstate → 添加历史记录",
    trapNote: "模拟结果: 后退后出现一条新的历史记录。",
  },
  explanation: [
    "iframe pushState 只改变自己的 URL，但这些条目会堆积到父标签页的后退栈中。用户想回到服务上一页时，可能只是在 iframe history 中循环。",
    "攻击价值主要是 annoyance / 把用户困在页面上。",
    '使用 <code>sandbox=""</code> 时 JS 被阻止，此攻击也会停止。只有 <code>allow-scripts</code> 时 history API 仍可自由调用。',
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
