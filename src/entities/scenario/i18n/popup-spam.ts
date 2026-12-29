import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: {
    self: string;
    external: string;
    flood: string;
    tabnab: string;
    clearLog: string;
  };
  log: {
    trySelf: string;
    tryExternal: string;
    returnWindow: string;
    returnBlocked: string;
    openerLinked: string;
    floodIntro: string;
    floodItem: string;
    tabnab1: string;
    tabnab2: string;
    popupBlocked: string;
    blocked: string;
  };
  explanation: string[];
}

const ko: IPageText = {
  title: "팝업 남발 (window.open)",
  summary:
    "window.open으로 새 창을 열어 팝업 차단, allow-popups, opener를 이용한 탭 바꿔치기를 확인합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    self: "이 페이지를 새 창으로 열기",
    external: "확인 화면을 새 창으로 열기",
    flood: "여러 개 동시 열기",
    tabnab: "opener 탭 바꿔치기 설명",
    clearLog: "로그 초기화",
  },
  log: {
    trySelf: "window.open(self) 시도",
    tryExternal: "window.open('/redirected?from=popup-spam') 시도",
    returnWindow: "반환: Window 객체",
    returnBlocked: "반환: null (팝업 차단됨)",
    openerLinked:
      "새 창과 부모가 opener로 연결되어 있습니다. noopener가 없으면 window.opener에 접근할 수 있습니다.",
    floodIntro:
      "3번 연속 window.open 시도 (브라우저는 보통 첫 1개 외에는 차단)",
    floodItem: "[{n}] {result}",
    tabnab1:
      "공격 상황: noopener 없이 새 창을 열면, 새 창이 opener.location을 바꿀 수 있습니다 (tabnabbing).",
    tabnab2:
      "(새 창 쪽에서 일어나는 동작이라 이 화면에서는 재현하지 않습니다.)",
    popupBlocked: "팝업 차단됨",
    blocked: "차단됨: {message}",
  },
  explanation: [
    "브라우저는 사용자 동작 없는 window.open을 막지만, 사용자가 iframe 영역을 누른 직후에는 보통 허용합니다.",
    "새 창이 부모와 같은 origin이면 opener로 부모를 직접 조작할 수 있습니다. 다른 origin이어도 <code>opener.location</code> 변경은 허용된다는 점에 주의하세요.",
  ],
  defense: [
    "<code>sandbox</code>에 <code>allow-popups</code>가 없으면 차단됩니다. 임의의 호스트를 iframe으로 허용한다면 이 키워드는 빼세요.",
    "<code>allow-popups</code>가 필요하다면 <code>allow-popups-to-escape-sandbox</code>는 주지 마세요. 이 값이 없으면 새 창도 같은 sandbox 제한을 물려받습니다.",
  ],
};

const en: IPageText = {
  title: "popup / window.open spam",
  summary:
    "Open new windows with window.open and inspect popup blocking, allow-popups, opener, and tabnabbing boundaries.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    self: "window.open(self)",
    external: "window.open(test target)",
    flood: "Open several at once",
    tabnab: "opener tabnabbing notes",
    clearLog: "Clear log",
  },
  log: {
    trySelf: "try window.open(self)",
    tryExternal: "try window.open('/redirected?from=popup-spam')",
    returnWindow: "returned: Window object",
    returnBlocked: "returned: null (popup blocked)",
    openerLinked:
      "opener linked to parent. Without noopener, window.opener is reachable.",
    floodIntro:
      "Try three window.open calls (browsers usually block all but the first)",
    floodItem: "[{n}] {result}",
    tabnab1:
      "Attack: open a new tab, then if it has no rel=noopener, opener.location can be replaced (tabnabbing)",
    tabnab2:
      "(Real tabnabbing happens inside the new tab; cannot be demoed from this page.)",
    popupBlocked: "popup blocked",
    blocked: "blocked: {message}",
  },
  explanation: [
    "Browsers block window.open without a user gesture, but right after the user clicks anything in the iframe it typically goes through.",
    "If the popup is same-origin with its opener, opener-based tabnabbing is possible. Cross-origin parents are largely safe — but <code>opener.location</code> writes are allowed even cross-origin.",
  ],
  defense: [
    "Without <code>allow-popups</code> in <code>sandbox</code>, popups are blocked. If you allow arbitrary-host iframes, drop this keyword.",
    "If you need <code>allow-popups</code>, do not also grant <code>allow-popups-to-escape-sandbox</code>. Without it, the new window inherits the same sandbox restrictions.",
  ],
};

const ja: IPageText = {
  title: "ポップアップの乱発（window.open）",
  summary:
    "window.open で新しいウィンドウを開き、ポップアップブロック、allow-popups、opener を使ったタブのすり替えを確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    self: "このページを新しいウィンドウで開く",
    external: "確認ページを新しいウィンドウで開く",
    flood: "複数を同時に開く",
    tabnab: "opener によるタブのすり替えの説明",
    clearLog: "ログをクリア",
  },
  log: {
    trySelf: "window.open(self) を試行",
    tryExternal: "window.open('/redirected?from=popup-spam') を試行",
    returnWindow: "戻り値: Window オブジェクト",
    returnBlocked: "戻り値: null（ポップアップがブロックされました）",
    openerLinked:
      "新しいウィンドウと親は opener でつながっています。noopener がないと window.opener にアクセスできます。",
    floodIntro:
      "window.open を 3 回連続で試行（通常ブラウザーは最初以外をブロック）",
    floodItem: "[{n}] {result}",
    tabnab1:
      "攻撃の流れ: noopener なしで新しいタブを開くと、そのタブが opener.location を変更できます（tabnabbing）。",
    tabnab2: "（新しいタブ側で起きる動作のため、このページでは再現しません。）",
    popupBlocked: "ポップアップがブロックされました",
    blocked: "ブロックされました: {message}",
  },
  explanation: [
    "ブラウザーはユーザー操作のない window.open をブロックしますが、ユーザーが iframe をクリックした直後は許可されることがよくあります。",
    "新しいウィンドウが親と同じオリジンなら、opener を通じて親を直接操作できます。異なるオリジンでも <code>opener.location</code> の変更は許可される点に注意してください。",
  ],
  defense: [
    "<code>sandbox</code> に <code>allow-popups</code> がなければブロックされます。任意のホストを iframe で許可するなら、このキーワードは外してください。",
    "<code>allow-popups</code> が必要な場合でも、<code>allow-popups-to-escape-sandbox</code> は付けないでください。この値がなければ、新しいウィンドウにも同じ sandbox の制限が引き継がれます。",
  ],
};

const zh: IPageText = {
  title: "滥开弹窗（window.open）",
  summary:
    "用 window.open 打开新窗口，检查弹窗拦截、allow-popups，以及通过 opener 替换标签页的问题。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    self: "在新窗口中打开本页面",
    external: "在新窗口中打开确认页面",
    flood: "同时打开多个",
    tabnab: "说明如何通过 opener 替换标签页",
    clearLog: "清空日志",
  },
  log: {
    trySelf: "尝试 window.open(self)",
    tryExternal: "尝试 window.open('/redirected?from=popup-spam')",
    returnWindow: "返回: Window 对象",
    returnBlocked: "返回: null（弹窗已拦截）",
    openerLinked:
      "新窗口与父页面通过 opener 相连。没有 noopener 时可以访问 window.opener。",
    floodIntro: "连续 3 次 window.open（浏览器通常只允许第一个）",
    floodItem: "[{n}] {result}",
    tabnab1:
      "攻击过程：打开新标签页时没有 noopener，新标签页就能修改 opener.location（tabnabbing）。",
    tabnab2: "（此行为发生在新标签页中，本页面不会重现。）",
    popupBlocked: "弹窗已拦截",
    blocked: "已拦截: {message}",
  },
  explanation: [
    "浏览器会阻止没有用户操作的 window.open，但用户刚点击过 iframe 区域时通常会允许。",
    "如果新窗口与父页面同源，就能通过 opener 直接操作父页面。请注意，即使跨源，也允许修改 <code>opener.location</code>。",
  ],
  defense: [
    "<code>sandbox</code> 中没有 <code>allow-popups</code> 时会被拦截。如果允许任意主机的 iframe，请去掉该关键字。",
    "如果需要 <code>allow-popups</code>，也不要授予 <code>allow-popups-to-escape-sandbox</code>。没有该值时，新窗口会继承相同的 sandbox 限制。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
