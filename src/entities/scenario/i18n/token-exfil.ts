import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "부모 창의 토큰·네트워크 요청 탈취 시도",
  summary:
    "예시 데이터로 부모 창의 토큰, 스토리지, 네트워크 요청에 어디까지 접근할 수 있는지 살펴봅니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    runAll: "전체 모의 점검",
    referrer: "document.referrer",
    ancestorOrigins: "ancestorOrigins",
    myStorage: "예시 스토리지 키",
    parentStorage: "parent.localStorage",
    askParent: "부모 창 토큰 요청 미리보기",
    hookXhr: "XHR/fetch 훅 미리보기",
    ownFetch: "자기 origin fetch 미리보기",
    clearLog: "로그 초기화",
  },
  log: {
    referrer: 'document.referrer = "{value}"',
    parentOrigin: "→ parent origin = {origin}, pathname = {pathname}",
    ancestor: "location.ancestorOrigins = {value}",
    ownStorage: "모의 점검: 예시 localStorage / sessionStorage 키",
    localKeys: "localStorage keys: {value}",
    sessionKeys: "sessionStorage keys: {value}",
    storageNote: "→ 부모 origin의 스토리지는 SOP 때문에 접근할 수 없습니다.",
    askParent: "모의 postMessage: 예시 토큰 요청",
    sent: "모의 응답: origin 검증으로 요청 거절",
    hookInstall: "모의 XHR/fetch 관찰: 자기 origin의 예시 요청만 표시",
    hookDone:
      "부모 페이지의 네트워크 요청은 별도 컨텍스트에서 실행되어 볼 수 없습니다.",
    tryParentStorage: "시도: parent.localStorage 키 접근",
    sopBlocked: "차단됨 (SOP): {message}",
    ownFetch: "모의 요청: 자기 origin GET /api/demo",
    status: "모의 응답: status={status}",
    runAll: "=== 전체 모의 점검 ===",
  },
  explanation: [
    "<strong>차단됨:</strong> parent.localStorage, parent.document.cookie, parent.document 접근과 부모의 XHR/fetch 가로채기는 SOP가 차단해야 합니다.",
    "<strong>가능할 수 있음:</strong> document.referrer와 location.ancestorOrigins 읽기, parent.postMessage 보내기, 자기 origin 안의 키 입력과 클릭 수집.",
  ],
  defense: [
    "<strong>주의:</strong> 부모가 메시지 리스너에서 토큰을 돌려준다면 허용하지 않은 iframe에도 토큰이 전달될 수 있습니다. 반드시 <code>event.origin</code>을 검증하세요.",
    "토큰을 postMessage로 넘겨야 한다면 <code>targetOrigin</code>을 수신 측 origin으로 정확히 지정하세요. 세션은 <code>HttpOnly</code> 쿠키에 두면 스크립트가 읽을 수 없습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Parent token and network theft attempts",
  summary:
    "Use sample values to see how far an iframe can reach into the parent window's tokens, storage, and network requests.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    runAll: "Run all simulations",
    referrer: "document.referrer",
    ancestorOrigins: "ancestorOrigins",
    myStorage: "Sample storage keys",
    parentStorage: "parent.localStorage",
    askParent: "Preview parent token request",
    hookXhr: "Preview XHR/fetch hooks",
    ownFetch: "Preview own-origin fetch",
    clearLog: "Clear log",
  },
  log: {
    referrer: 'document.referrer = "{value}"',
    parentOrigin: "→ parent origin = {origin}, pathname = {pathname}",
    ancestor: "location.ancestorOrigins = {value}",
    ownStorage: "Simulated probe: sample localStorage and sessionStorage keys",
    localKeys: "localStorage keys: {value}",
    sessionKeys: "sessionStorage keys: {value}",
    storageNote: "→ SOP blocks access to parent-origin storage",
    askParent: "Simulated postMessage: sample token request",
    sent: "Simulated response: origin validation rejects the request",
    hookInstall: "Simulated XHR/fetch observation: sample own-origin request",
    hookDone: "Parent network requests run in a separate context.",
    tryParentStorage: "try: access parent.localStorage keys",
    sopBlocked: "blocked (SOP): {message}",
    ownFetch: "Simulated request: own-origin GET /api/demo",
    status: "Simulated response: status={status}",
    runAll: "=== All simulated probes ===",
  },
  explanation: [
    "<strong>Blocked:</strong> parent.localStorage, parent.document.cookie, parent.document access, and intercepting parent XHR/fetch should all be blocked by SOP.",
    "<strong>May still work:</strong> reading document.referrer and location.ancestorOrigins, sending parent.postMessage, and capturing keystrokes and clicks inside the iframe's own origin.",
  ],
  defense: [
    "<strong>Watch out:</strong> if the parent returns tokens from a message listener, an unauthorized iframe can receive them too. Always validate <code>event.origin</code>.",
    "If a token must be passed with postMessage, set <code>targetOrigin</code> to the exact receiving origin. Keeping the session in an <code>HttpOnly</code> cookie puts it out of reach of scripts.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "親のトークンと通信へのアクセス",
  summary:
    "サンプルデータを使い、親ウィンドウのトークン、ストレージ、通信にどこまでアクセスできるかを確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    runAll: "すべての模擬確認を実行",
    referrer: "document.referrer",
    ancestorOrigins: "ancestorOrigins",
    myStorage: "サンプルのストレージキー",
    parentStorage: "parent.localStorage",
    askParent: "親へのトークン要求をプレビュー",
    hookXhr: "XHR/fetch フックをプレビュー",
    ownFetch: "自分のオリジンの fetch をプレビュー",
    clearLog: "ログをクリア",
  },
  log: {
    referrer: 'document.referrer = "{value}"',
    parentOrigin: "→ parent オリジン = {origin}, pathname = {pathname}",
    ancestor: "location.ancestorOrigins = {value}",
    ownStorage: "模擬確認: localStorage と sessionStorage のサンプルキー",
    localKeys: "localStorage keys: {value}",
    sessionKeys: "sessionStorage keys: {value}",
    storageNote: "→ 親オリジンのストレージには SOP によりアクセスできません。",
    askParent: "模擬 postMessage: サンプルのトークン要求",
    sent: "模擬レスポンス: オリジン検証により要求を拒否",
    hookInstall: "模擬 XHR/fetch 監視: 自分のオリジンのサンプルリクエスト",
    hookDone:
      "親ページの通信は別のコンテキストで実行されるため、見ることができません。",
    tryParentStorage: "試行: parent.localStorage のキーを読む",
    sopBlocked: "ブロックされました（SOP）: {message}",
    ownFetch: "模擬リクエスト: 自分のオリジンへの GET /api/demo",
    status: "模擬レスポンス: status={status}",
    runAll: "=== すべての模擬確認 ===",
  },
  explanation: [
    "<strong>ブロックされる:</strong> parent.localStorage、parent.document.cookie、parent.document へのアクセスと、親の XHR/fetch の傍受は SOP によってブロックされるはずです。",
    "<strong>可能な場合がある:</strong> document.referrer と location.ancestorOrigins の読み取り、parent.postMessage の送信、自分のオリジン内での入力の収集。",
  ],
  defense: [
    "<strong>注意:</strong> 親のメッセージリスナーがトークンを返すと、許可していない iframe にも渡ることがあります。必ず <code>event.origin</code> を検証してください。",
    "トークンを postMessage で渡す必要があるなら、<code>targetOrigin</code> に受信側のオリジンを正確に指定してください。セッションを <code>HttpOnly</code> の Cookie に置けば、スクリプトからは読めません。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "访问父页面的 token 和网络请求",
  summary:
    "使用示例数据，看看 iframe 能访问到父窗口的 token、存储和网络请求的哪些部分。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    runAll: "运行全部模拟",
    referrer: "document.referrer",
    ancestorOrigins: "ancestorOrigins",
    myStorage: "示例存储键",
    parentStorage: "parent.localStorage",
    askParent: "预览向父窗口请求 token",
    hookXhr: "预览 XHR/fetch 钩子",
    ownFetch: "预览同源 fetch",
    clearLog: "清空日志",
  },
  log: {
    referrer: 'document.referrer = "{value}"',
    parentOrigin: "→ parent 源 = {origin}, pathname = {pathname}",
    ancestor: "location.ancestorOrigins = {value}",
    ownStorage: "模拟探测: localStorage 和 sessionStorage 的示例键",
    localKeys: "localStorage keys: {value}",
    sessionKeys: "sessionStorage keys: {value}",
    storageNote: "→ 受 SOP 限制，无法访问父页面的存储。",
    askParent: "模拟 postMessage: 示例 token 请求",
    sent: "模拟响应: origin 校验未通过，请求被拒绝",
    hookInstall: "模拟 XHR/fetch 观察: 展示同源示例请求",
    hookDone: "父页面的网络请求在独立的上下文中执行，无法查看。",
    tryParentStorage: "尝试: 读取 parent.localStorage 的键",
    sopBlocked: "已拦截（SOP）: {message}",
    ownFetch: "模拟请求: 同源 GET /api/demo",
    status: "模拟响应: status={status}",
    runAll: "=== 全部模拟探测 ===",
  },
  explanation: [
    "<strong>应被拦截:</strong> 访问 parent.localStorage、parent.document.cookie、parent.document，以及拦截父页面的 XHR/fetch，都应由 SOP 阻止。",
    "<strong>可能成功:</strong> 读取 document.referrer 和 location.ancestorOrigins、发送 parent.postMessage，以及收集当前源内的输入。",
  ],
  defense: [
    "<strong>注意:</strong> 如果父页面的消息监听器会返回 token，未获授权的 iframe 也可能收到。必须校验 <code>event.origin</code>。",
    "如果必须通过 postMessage 传递 token，请把 <code>targetOrigin</code> 精确设置为接收方的源。把会话放在 <code>HttpOnly</code> Cookie 中，脚本就无法读取。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
