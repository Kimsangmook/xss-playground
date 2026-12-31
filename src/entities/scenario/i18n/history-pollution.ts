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
  title: "뒤로가기 히스토리 오염 (pushState)",
  summary:
    "iframe의 히스토리 항목이 부모 탭의 뒤로가기에 영향을 주는 상황을 시뮬레이션합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    pollute10: "히스토리 10개 추가 미리보기",
    pollute100: "히스토리 100개 추가 미리보기",
    trap: "뒤로가기 막기 미리보기",
    clearLog: "로그 초기화",
  },
  log: {
    polluting: "모의 pushState: 히스토리 {count}개 추가",
    done: "모의 결과: 부모 탭에서 뒤로가기를 누르면 iframe 히스토리를 거칩니다.",
    intercepted: "모의 popstate → 히스토리 추가",
    trapNote: "모의 결과: 뒤로가기 직후 새 히스토리 항목이 생깁니다.",
  },
  explanation: [
    "iframe의 pushState는 자기 URL만 바꾸지만, 히스토리 항목은 부모 탭의 뒤로가기 스택에 쌓입니다. 이전 화면으로 돌아가려고 뒤로가기를 눌러도 iframe 히스토리만 넘어갈 수 있습니다.",
    "주로 사용자를 방해하거나 사이트에서 이탈하지 못하게 붙잡아 두는 데 쓰입니다.",
  ],
  defense: [
    '<code>sandbox=""</code>이면 JS 실행이 막혀 이 공격도 차단됩니다. <code>allow-scripts</code>를 주면 history API를 자유롭게 호출할 수 있습니다.',
    "스크립트가 필요한 임베드에서 history만 막는 sandbox 값은 없습니다. 허용 목록에 있는 신뢰할 수 있는 호스트만 임베드하는 것이 현실적인 방어입니다.",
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
    done: "Simulated result: going back steps through the iframe's history.",
    intercepted: "Simulated popstate → add a history entry",
    trapNote: "Simulated result: a new history entry appears after going back.",
  },
  explanation: [
    "An iframe's pushState only changes its own URL, but the entries pile up in the parent tab's back stack. A user hitting Back to return to the previous page may just step through the iframe's history instead.",
    "The impact is mostly nuisance: annoying users or keeping them from leaving the site.",
  ],
  defense: [
    'With <code>sandbox=""</code> (empty), JS is blocked and so is this attack. Once you add <code>allow-scripts</code>, the History API is fully available.',
    "No sandbox keyword blocks only the history API for an embed that needs scripts. The practical defense is to embed only trusted hosts from an allowlist.",
  ],
};

const ja: IPageText = {
  title: "「戻る」履歴の汚染（pushState）",
  summary:
    "iframe の履歴が親タブの戻る操作に及ぼす影響をシミュレーションします。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    pollute10: "履歴 10 件の追加をプレビュー",
    pollute100: "履歴 100 件の追加をプレビュー",
    trap: "戻る操作の妨害をプレビュー",
    clearLog: "ログをクリア",
  },
  log: {
    polluting: "模擬 pushState: 履歴を {count} 件追加",
    done: "模擬結果: 親タブの戻る操作が iframe の履歴をたどります。",
    intercepted: "模擬 popstate → 履歴を追加",
    trapNote: "模擬結果: 戻る操作の直後に履歴が追加されます。",
  },
  explanation: [
    "iframe の pushState が変えるのは自分の URL だけですが、履歴は親タブに積み重なります。前の画面に戻ろうとしても、iframe の履歴だけをたどることがあります。",
    "主に、ユーザーの操作を妨害したり、サイトから離脱しにくくしたりする目的で使われます。",
  ],
  defense: [
    '<code>sandbox=""</code> なら JS が実行されないため、この攻撃もブロックされます。<code>allow-scripts</code> を付けると history API を自由に呼び出せます。',
    "スクリプトが必要な埋め込みで、history だけを止める sandbox の値はありません。許可リストに載せた信頼できるホストだけを埋め込むのが現実的な対策です。",
  ],
};

const zh: IPageText = {
  title: "污染后退记录（pushState）",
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
    "iframe 的 pushState 只改变自己的 URL，但记录会累积到父标签页的后退历史中。用户想返回上一页时，可能只是在 iframe 的记录里来回跳。",
    "主要用于干扰用户，或让用户难以离开网站。",
  ],
  defense: [
    '设为 <code>sandbox=""</code> 时 JS 无法执行，这种攻击也随之被拦截。加上 <code>allow-scripts</code> 后就可以随意调用 history API。',
    "对需要脚本的嵌入内容来说，没有只禁用 history 的 sandbox 值。切实可行的防御是用白名单只嵌入可信域名。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
