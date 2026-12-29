import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "top.location 강제 리다이렉트",
  summary:
    "iframe 안에서 부모 창 전체를 다른 URL로 보내고, sandbox allow-top-navigation에 따른 차이를 확인합니다.",
  actionLabels: {
    tryTop: "window.top.location = url",
    tryAssign: "window.top.location.assign()",
    tryAnchor: "<a target=_top>을 코드로 클릭",
    tryMetaRefresh: "meta refresh (자기 origin)",
    scheduleAuto: "{n}초 뒤 자동 이동 (피싱 상황)",
    clearLog: "로그 초기화",
  },
  logMessages: {
    checkTop: "window.top === window.self ? {value}",
    tryTopLog: '시도: window.top.location = "{target}"',
    successNav: "호출 성공 (페이지가 곧 이동합니다)",
    tryAssignLog: '시도: window.top.location.assign("{target}")',
    successPlain: "호출 성공",
    blocked: "차단됨: {message}",
    tryAnchorLog: '시도: <a target="_top" href="{target}">을 코드로 클릭',
    anchorCalled: "클릭 호출 완료 (허용되면 페이지가 이동합니다)",
    tryMetaLog:
      '시도: meta http-equiv="refresh" 삽입 (자기 origin 내에서만 동작)',
    metaInserted: "meta refresh 삽입 완료",
    autoScheduled: "{n}초 뒤 자동 리다이렉트 예약",
  },
  explanation: [
    "같은 origin의 프레임은 <code>window.top.location</code>으로 최상위 페이지를 바꿀 수 있습니다. 다른 origin의 프레임은 최신 브라우저에서 보통 사용자가 조작한 뒤에만 허용됩니다. SOP는 읽기를 막을 뿐, 이런 이동까지 막아 주지는 않습니다.",
    'sandbox에 <code>allow-top-navigation</code>을 주지 않으면 막을 수 있습니다. <code>sandbox="allow-scripts"</code>만 줘도 차단됩니다.',
    "공격 효과가 큽니다. 믿고 쓰던 서비스에서 무언가를 누른 직후 탭 전체가 피싱 사이트로 바뀔 수 있습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "top.location forced redirect",
  summary:
    "Replace the whole parent window from inside an iframe and compare sandbox allow-top-navigation behavior.",
  actionLabels: {
    tryTop: "window.top.location = url",
    tryAssign: "window.top.location.assign()",
    tryAnchor: "<a target=_top> fake click",
    tryMetaRefresh: "meta refresh (same-origin only)",
    scheduleAuto: "Auto-fire in {n}s (phishing scenario)",
    clearLog: "Clear log",
  },
  logMessages: {
    checkTop: "window.top === window.self ? {value}",
    tryTopLog: 'try: window.top.location = "{target}"',
    successNav: "call succeeded (page navigating shortly)",
    tryAssignLog: 'try: window.top.location.assign("{target}")',
    successPlain: "call succeeded",
    blocked: "blocked: {message}",
    tryAnchorLog: 'try: <a target="_top" href="{target}"> fake click',
    anchorCalled: "click dispatched (navigation if allowed)",
    tryMetaLog: 'try: insert meta http-equiv="refresh" (same-origin only)',
    metaInserted: "meta refresh inserted",
    autoScheduled: "auto-redirect scheduled in {n}s",
  },
  explanation: [
    "A same-origin frame can change the top-level page with <code>window.top.location</code>; modern browsers usually allow cross-origin frames to do it only after user interaction. SOP blocks reads, but it does not fully replace navigation controls for this surface.",
    'To block it, do not grant <code>allow-top-navigation</code> in sandbox. Even <code>sandbox="allow-scripts"</code> is enough to block.',
    "The attack value is high: after the user clicks inside a trusted service, the whole tab can be replaced by a phishing site.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "top.location 強制リダイレクト",
  summary:
    "iframe の中から親ウィンドウ全体を別の URL へ移動させ、sandbox の allow-top-navigation による違いを確認します。",
  actionLabels: {
    tryTop: "window.top.location = url",
    tryAssign: "window.top.location.assign()",
    tryAnchor: "<a target=_top> をコードでクリック",
    tryMetaRefresh: "meta refresh（同一オリジンのみ）",
    scheduleAuto: "{n} 秒後に自動で移動（フィッシングを想定）",
    clearLog: "ログをクリア",
  },
  logMessages: {
    checkTop: "window.top === window.self ? {value}",
    tryTopLog: '試行: window.top.location = "{target}"',
    successNav: "呼び出し成功（まもなく遷移します）",
    tryAssignLog: '試行: window.top.location.assign("{target}")',
    successPlain: "呼び出し成功",
    blocked: "ブロックされました: {message}",
    tryAnchorLog: '試行: <a target="_top" href="{target}"> をコードでクリック',
    anchorCalled: "クリックを呼び出しました（許可されていれば移動します）",
    tryMetaLog: '試行: meta http-equiv="refresh" を挿入（同一オリジンのみ）',
    metaInserted: "meta refresh を挿入しました",
    autoScheduled: "{n} 秒後の自動リダイレクトを予約しました",
  },
  explanation: [
    "同じオリジンのフレームは <code>window.top.location</code> で最上位のページを変更できます。異なるオリジンのフレームは、最近のブラウザーでは通常ユーザーが操作した後にだけ許可されます。SOP は読み取りを止めますが、こうした移動までは防ぎません。",
    'sandbox に <code>allow-top-navigation</code> を付けなければ防げます。<code>sandbox="allow-scripts"</code> だけでもブロックされます。',
    "攻撃の効果は大きくなります。信頼しているサービスで何かをクリックした直後に、タブ全体がフィッシングサイトに変わることがあるためです。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "top.location 强制跳转",
  summary:
    "从 iframe 中把整个父窗口跳转到其他 URL，比较 sandbox 的 allow-top-navigation 带来的差异。",
  actionLabels: {
    tryTop: "window.top.location = url",
    tryAssign: "window.top.location.assign()",
    tryAnchor: "用代码点击 <a target=_top>",
    tryMetaRefresh: "meta refresh（仅同源）",
    scheduleAuto: "{n} 秒后自动跳转（模拟钓鱼）",
    clearLog: "清空日志",
  },
  logMessages: {
    checkTop: "window.top === window.self ? {value}",
    tryTopLog: '尝试: window.top.location = "{target}"',
    successNav: "调用成功（页面即将跳转）",
    tryAssignLog: '尝试: window.top.location.assign("{target}")',
    successPlain: "调用成功",
    blocked: "已拦截: {message}",
    tryAnchorLog: '尝试: 用代码点击 <a target="_top" href="{target}">',
    anchorCalled: "已触发点击（如被允许则会跳转）",
    tryMetaLog: '尝试插入 meta http-equiv="refresh"（仅同源）',
    metaInserted: "meta refresh 已插入",
    autoScheduled: "已安排 {n} 秒后自动重定向",
  },
  explanation: [
    "同源框架可以通过 <code>window.top.location</code> 更改顶层页面。跨源框架在现代浏览器中通常只有在用户操作后才被允许。SOP 会阻止读取，但不会阻止这种跳转。",
    '不在 sandbox 中授予 <code>allow-top-navigation</code> 即可阻止。仅使用 <code>sandbox="allow-scripts"</code> 也会拦截。',
    "攻击效果很强：用户在信任的服务中点击后，整个标签页可能变成钓鱼网站。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
