import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "Same-Origin Policy 확인 (막혀야 정상)",
  summary:
    "부모의 DOM, 저장소, 쿠키에 접근해 보며 SOP가 막는 것과 허용하는 것을 확인합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    parentDocument: "parent.document 읽기",
    parentLocation: "parent.location 읽기",
    parentLocationWrite: "parent.location 쓰기 (안내)",
    parentCookie: "parent.document.cookie",
    localStorage: "localStorage 비교",
    fetchSelf: "fetch (자기 origin)",
    fetchParent: "fetch (부모 origin)",
    clearLog: "로그 초기화",
  },
  text: {
    callout:
      "안 되는 것을 확인하는 화면입니다. 부모에 접근하려는 시도는 모두 차단되어야 정상이며, 부모와 같은 origin에 임베드했다면 일부가 성공할 수 있습니다.",
  },
  log: {
    tryDocument: "시도: parent.document 접근",
    documentSuccess: "성공 (같은 origin): {html}...",
    sopBlocked: "차단됨 (SOP): {message}",
    tryLocation: "시도: parent.location.href 읽기",
    locationSuccess: "성공 (같은 origin): {href}",
    tryLocationWrite: "시도: parent.location.href = ... (쓰기)",
    locationWriteNote:
      "참고: location 쓰기는 다른 origin이어도 허용될 수 있습니다 (top-redirect 시나리오 참고).",
    tryCookie:
      "시도: parent.document.cookie 읽기 → parent.document와 똑같이 차단됩니다.",
    tryOwnStorage: "시도: 자기 origin localStorage",
    ownStorage: "자기 origin의 저장소: {value}",
    failed: "실패: {message}",
    storageNote:
      "참고: 부모 origin의 localStorage는 SOP 때문에 접근할 수 없습니다. 쿠키와 sessionStorage도 같습니다.",
    tryFetchSelf: "시도: fetch('/') 자기 origin",
    fetchStatus: "결과: status={status}",
    tryFetchParent:
      "시도: fetch(부모 origin) → CORS 헤더가 없으면 응답을 읽을 수 없습니다.",
    fetchParentNote:
      "참고: 요청은 나가지만 응답은 읽을 수 없습니다. 쿠키 전송은 SameSite 정책을 따릅니다.",
  },
  explanation: [
    "다른 origin의 iframe은 부모의 DOM, 저장소, 쿠키를 직접 읽지 못합니다. SOP가 실제로 보호하는 영역입니다.",
    "반면 <code>parent.location</code> 쓰기, <code>parent.postMessage</code>, 폼 제출, fetch 요청 자체는 다른 origin이어도 허용될 수 있습니다.",
    "그래서 다른 origin의 iframe은 부모 데이터를 직접 훔치기보다 사용자를 속이거나, 메시지 처리를 악용하거나, 요청을 몰래 보내는 쪽이 더 위험합니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Same-Origin Policy probe (expected failures)",
  summary:
    "Attempt parent DOM, storage, and cookie access to see exactly what SOP blocks and what it still allows.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    parentDocument: "Read parent.document",
    parentLocation: "Read parent.location",
    parentLocationWrite: "Write parent.location (note)",
    parentCookie: "parent.document.cookie",
    localStorage: "Compare localStorage",
    fetchSelf: "fetch (own origin)",
    fetchParent: "fetch (parent origin)",
    clearLog: "Clear log",
  },
  text: {
    callout:
      "This page verifies the things that should fail. Every direct parent access should be blocked. Some probes can succeed if embedded same-origin.",
  },
  log: {
    tryDocument: "try: access parent.document",
    documentSuccess: "success (not cross-origin): {html}...",
    sopBlocked: "blocked (SOP): {message}",
    tryLocation: "try: read parent.location.href",
    locationSuccess: "success (same-origin): {href}",
    tryLocationWrite: "try: parent.location.href = ... (write)",
    locationWriteNote:
      "note: location writes can be allowed cross-origin (see top-redirect)",
    tryCookie:
      "try: read parent.document.cookie → blocked like parent.document",
    tryOwnStorage: "try: own-origin localStorage",
    ownStorage: "own-origin storage: {value}",
    failed: "failed: {message}",
    storageNote:
      "note: parent-origin localStorage is inaccessible by SOP. cookie/sessionStorage are the same.",
    tryFetchSelf: "try: fetch('/') own origin",
    fetchStatus: "result: status={status}",
    tryFetchParent:
      "try: fetch(parent origin) → response read blocked without CORS",
    fetchParentNote:
      "note: the request may leave, but response reading is blocked. Cookies follow SameSite policy.",
  },
  explanation: [
    "A cross-origin iframe cannot directly read the parent's DOM, storage, or cookies. This is the area SOP truly protects.",
    "By contrast, <code>parent.location</code> writes, <code>parent.postMessage</code>, form submit, and sending fetch requests may still be allowed cross-origin.",
    "The risk surface of cross-origin iframes is often user deception, message-handler abuse, and automatic requests rather than direct parent-data theft.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "Same-Origin Policy の確認（失敗するのが正常）",
  summary:
    "親の DOM、ストレージ、Cookie へのアクセスを試し、SOP が止めるものと許可するものを確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    parentDocument: "parent.document を読む",
    parentLocation: "parent.location を読む",
    parentLocationWrite: "parent.location への書き込み（説明）",
    parentCookie: "parent.document.cookie",
    localStorage: "localStorage の比較",
    fetchSelf: "fetch（自分のオリジン）",
    fetchParent: "fetch（親のオリジン）",
    clearLog: "ログをクリア",
  },
  text: {
    callout:
      "失敗するはずの操作を確認するページです。親へのアクセスはすべてブロックされるのが正常です。同じオリジンに埋め込んだ場合は、一部が成功することがあります。",
  },
  log: {
    tryDocument: "試行: parent.document へアクセス",
    documentSuccess: "成功（同じオリジン）: {html}...",
    sopBlocked: "ブロックされました（SOP）: {message}",
    tryLocation: "試行: parent.location.href を読む",
    locationSuccess: "成功（同じオリジン）: {href}",
    tryLocationWrite: "試行: parent.location.href = ...（書き込み）",
    locationWriteNote:
      "補足: location への書き込みは、異なるオリジンでも許可されることがあります（top-redirect を参照）。",
    tryCookie:
      "試行: parent.document.cookie を読む → parent.document と同じくブロックされます。",
    tryOwnStorage: "試行: 自分のオリジンの localStorage",
    ownStorage: "自分のオリジンのストレージ: {value}",
    failed: "失敗: {message}",
    storageNote:
      "補足: 親オリジンの localStorage には SOP によりアクセスできません。Cookie と sessionStorage も同じです。",
    tryFetchSelf: "試行: fetch('/')（自分のオリジン）",
    fetchStatus: "結果: status={status}",
    tryFetchParent:
      "試行: fetch(親オリジン) → CORS ヘッダーがなければ応答を読めません。",
    fetchParentNote:
      "補足: リクエストは送られますが、応答は読めません。Cookie の送信は SameSite に従います。",
  },
  explanation: [
    "異なるオリジンの iframe は、親の DOM、ストレージ、Cookie を直接読めません。これが SOP の実際に守る範囲です。",
    "一方、<code>parent.location</code> への書き込み、<code>parent.postMessage</code>、フォーム送信、fetch の送信自体は、異なるオリジンでも許可されることがあります。",
    "そのため異なるオリジンの iframe では、親のデータを直接盗むことよりも、ユーザーをだます、メッセージ処理を悪用する、ひそかにリクエストを送るといった危険のほうが大きくなります。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "检查 Same-Origin Policy（失败才正常）",
  summary: "尝试访问父页面的 DOM、存储和 Cookie，确认 SOP 阻止什么、允许什么。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    parentDocument: "读取 parent.document",
    parentLocation: "读取 parent.location",
    parentLocationWrite: "写入 parent.location（说明）",
    parentCookie: "parent.document.cookie",
    localStorage: "比较 localStorage",
    fetchSelf: "fetch（自己的源）",
    fetchParent: "fetch（父页面的源）",
    clearLog: "清空日志",
  },
  text: {
    callout:
      "此页面用于确认应当失败的操作。访问父页面的尝试全部被拦截才正常。如果以同源方式嵌入，部分操作可能成功。",
  },
  log: {
    tryDocument: "尝试访问 parent.document",
    documentSuccess: "成功（同源）: {html}...",
    sopBlocked: "已拦截（SOP）: {message}",
    tryLocation: "尝试读取 parent.location.href",
    locationSuccess: "成功（同源）: {href}",
    tryLocationWrite: "尝试 parent.location.href = ...（写入）",
    locationWriteNote:
      "说明：location 写入在 cross-origin 下也可能被允许（见 top-redirect）",
    tryCookie:
      "尝试读取 parent.document.cookie → 与 parent.document 一样会被拦截。",
    tryOwnStorage: "尝试: 自己源的 localStorage",
    ownStorage: "自己源的存储: {value}",
    failed: "失败: {message}",
    storageNote:
      "说明：受 SOP 保护，无法访问父页面的 localStorage。Cookie 和 sessionStorage 也一样。",
    tryFetchSelf: "尝试: fetch('/')（自己的源）",
    fetchStatus: "结果: status={status}",
    tryFetchParent:
      "尝试: fetch(父页面的源) → 没有 CORS 响应头时无法读取响应。",
    fetchParentNote:
      "说明：请求会发出，但无法读取响应。Cookie 是否发送取决于 SameSite 策略。",
  },
  explanation: [
    "跨源 iframe 不能直接读取父页面的 DOM、存储或 Cookie。这正是 SOP 保护的范围。",
    "相反，写入 <code>parent.location</code>、调用 <code>parent.postMessage</code>、提交表单和发送 fetch 请求，即使跨源也可能被允许。",
    "因此，跨源 iframe 的主要风险不是直接窃取父页面数据，而是欺骗用户、滥用消息处理或偷偷发送请求。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
