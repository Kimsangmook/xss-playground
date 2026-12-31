import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: { post: string; get: string; clearLog: string };
  log: {
    request: string;
    blocked: string;
    allowed: string;
    cookieNote: string;
  };
  text: { allowForms: string };
  explanation: string[];
}

const ko: IPageText = {
  title: "숨겨진 폼 자동 제출 (CSRF 유사)",
  summary:
    "다른 사이트로 보내는 폼 제출을 모의 실행해 sandbox allow-forms 유무에 따라 차단되는지 확인합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    post: "POST 제출 미리보기",
    get: "GET 제출 미리보기",
    clearLog: "로그 초기화",
  },
  log: {
    request: "모의 요청: {method} https://receiver.example.invalid/demo",
    blocked: "모의 결과: allow-forms가 없어 제출 차단",
    allowed: "모의 결과: allow-forms가 있어 폼 제출 허용",
    cookieNote:
      "쿠키 전송 여부는 요청 컨텍스트와 SameSite 설정에 따라 달라집니다.",
  },
  text: { allowForms: "모의 샌드박스에 allow-forms 추가" },
  explanation: [
    "폼은 다른 origin으로도 자유롭게 제출할 수 있습니다. CSRF로 이어지는지는 대상 사이트 쿠키의 SameSite 설정에 달려 있습니다.",
    "iframe은 외부 도메인의 응답을 읽을 수 없습니다(SOP). 하지만 요청이 도달하는 것만으로 공격이 성립하는 경우가 많습니다.",
  ],
  defense: [
    "<code>sandbox</code>에 <code>allow-forms</code>가 없으면 제출 자체가 차단됩니다. 신뢰하는 호스트만 허용하는 것이 아니라면 이 키워드는 빼는 편이 안전합니다.",
    "상태를 변경하는 요청에는 CSRF 토큰을 검증하고, 세션 쿠키는 <code>SameSite=Lax</code> 이상으로 설정하세요. 서버에서 <code>Origin</code>이나 <code>Sec-Fetch-Site</code> 헤더를 확인하는 것도 도움이 됩니다.",
  ],
};

const en: IPageText = {
  title: "Hidden form auto-submit (CSRF-like)",
  summary:
    "Compare how sandbox allow-forms affects a simulated cross-origin form submission.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    post: "Preview POST submission",
    get: "Preview GET submission",
    clearLog: "Clear log",
  },
  log: {
    request:
      "Simulated request: {method} https://receiver.example.invalid/demo",
    blocked:
      "Simulated result: sandbox blocks the submission because allow-forms is absent",
    allowed: "Simulated result: allow-forms permits form submission",
    cookieNote:
      "Whether cookies are sent depends on the request context and SameSite policy.",
  },
  text: { allowForms: "Add allow-forms to the simulated sandbox" },
  explanation: [
    "Forms can submit cross-origin without restriction. Whether that turns into CSRF depends on the SameSite setting of the target site's cookies.",
    "SOP stops the iframe from reading the response, but often the request simply reaching the target is the attack.",
  ],
  defense: [
    "Without <code>allow-forms</code> in <code>sandbox</code>, the submission is blocked outright. Leave the keyword out unless you only embed hosts you trust.",
    "Check a CSRF token on state-changing requests and set session cookies to <code>SameSite=Lax</code> or stricter. Checking the <code>Origin</code> or <code>Sec-Fetch-Site</code> header on the server helps as well.",
  ],
};

const ja: IPageText = {
  title: "隠しフォームの自動送信（CSRF に類似）",
  summary:
    "別サイトへのフォーム送信を模擬し、sandbox の allow-forms によってブロックされるか確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    post: "POST 送信をプレビュー",
    get: "GET 送信をプレビュー",
    clearLog: "ログをクリア",
  },
  log: {
    request: "模擬リクエスト: {method} https://receiver.example.invalid/demo",
    blocked: "模擬結果: allow-forms がないためフォーム送信をブロック",
    allowed: "模擬結果: allow-forms によりフォーム送信を許可",
    cookieNote:
      "Cookie が送信されるかどうかは、リクエストのコンテキストと SameSite の設定によって変わります。",
  },
  text: { allowForms: "模擬サンドボックスに allow-forms を追加" },
  explanation: [
    "フォームは異なるオリジンにも自由に送信できます。CSRF になるかどうかは、対象サイトの Cookie の SameSite 設定によって決まります。",
    "iframe は外部ドメインのレスポンスを読めません（SOP）。ただし、リクエストが届くだけで攻撃になることも少なくありません。",
  ],
  defense: [
    "<code>sandbox</code> に <code>allow-forms</code> がなければ、送信自体がブロックされます。信頼するホストだけに限定していないなら、このキーワードは外すほうが安全です。",
    "状態を変更するリクエストでは CSRF トークンを検証し、セッション Cookie は <code>SameSite=Lax</code> 以上に設定してください。サーバーで <code>Origin</code> や <code>Sec-Fetch-Site</code> ヘッダーを確認することも有効です。",
  ],
};

const zh: IPageText = {
  title: "自动提交隐藏表单（类似 CSRF）",
  summary:
    "模拟向其他网站提交表单，确认 sandbox 的 allow-forms 是否会影响提交。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    post: "预览 POST 提交",
    get: "预览 GET 提交",
    clearLog: "清空日志",
  },
  log: {
    request: "模拟请求: {method} https://receiver.example.invalid/demo",
    blocked: "模拟结果: 缺少 allow-forms，沙箱拦截表单提交",
    allowed: "模拟结果: allow-forms 允许提交表单",
    cookieNote: "请求是否携带 Cookie 取决于请求上下文和 SameSite 策略。",
  },
  text: { allowForms: "给模拟沙箱加上 allow-forms" },
  explanation: [
    "表单可以自由提交到其他源。是否构成 CSRF，取决于目标网站 Cookie 的 SameSite 设置。",
    "iframe 无法读取外部域名的响应（SOP），但很多时候请求能够到达就已构成攻击。",
  ],
  defense: [
    "<code>sandbox</code> 中没有 <code>allow-forms</code> 时，提交会被直接拦截。除非只嵌入可信域名，否则最好去掉这个关键字。",
    "对会改变状态的请求校验 CSRF token，并把会话 Cookie 设置为 <code>SameSite=Lax</code> 或更严格。在服务器端检查 <code>Origin</code> 或 <code>Sec-Fetch-Site</code> 请求头也有帮助。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
