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
  title: "숨겨진 form 자동 submit (CSRF-like)",
  summary:
    "가상 외부 양식 요청에 sandbox allow-forms 설정을 적용해 차단 여부를 확인합니다.",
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
    allowed: "모의 결과: allow-forms가 있어 양식 제출 허용",
    cookieNote: "쿠키 첨부 여부는 요청 문맥과 SameSite 설정에 따라 달라집니다.",
  },
  text: { allowForms: "모의 샌드박스에 allow-forms 추가" },
  explanation: [
    "form submit 은 cross-origin 으로 자유롭게 보낼 수 있습니다. 문제는 타깃 사이트가 SameSite=Lax/Strict 쿠키를 쓰는지에 따라 CSRF 가능 여부가 결정됩니다.",
    "<code>sandbox</code> 에 <code>allow-forms</code> 가 없으면 submit 자체가 차단됩니다. 신뢰 호스트만 allowlist 로 받지 않는다면 이 키워드는 빼는 게 안전합니다.",
    '참고: 외부 도메인으로 보낸 응답을 iframe 안에서 읽을 수는 없습니다 (SOP). 하지만 "요청이 도달했다" 자체가 공격일 때가 많습니다.',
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
      "Cookie inclusion depends on the request context and SameSite policy.",
  },
  text: { allowForms: "Add allow-forms to the simulated sandbox" },
  explanation: [
    "Form submit can cross origins freely. Whether it becomes CSRF depends on the target's cookie SameSite policy.",
    "Without <code>allow-forms</code> in <code>sandbox</code>, submit is blocked outright. Drop the keyword unless you also have a host allowlist.",
    'Note: SOP prevents the iframe from reading the response, but often "the request reached the target" is the attack.',
  ],
};

const ja: IPageText = {
  title: "隠し form 自動 submit (CSRF-like)",
  summary:
    "クロスオリジンの模擬フォーム送信に対する sandbox allow-forms の影響を確認します。",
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
      "Cookie の送信はリクエストの文脈と SameSite ポリシーに依存します。",
  },
  text: { allowForms: "模擬サンドボックスに allow-forms を追加" },
  explanation: [
    "form submit は cross-origin に送信できます。CSRF になるかは target の cookie SameSite policy に依存します。",
    "<code>sandbox</code> に <code>allow-forms</code> がない場合 submit 自体がブロックされます。host allowlist がないならこの keyword は外すのが安全です。",
    "外部 domain の response を iframe 内で読むことはできません (SOP)。しかし request が届くこと自体が攻撃になる場合があります。",
  ],
};

const zh: IPageText = {
  title: "隐藏 form 自动 submit（类似 CSRF）",
  summary: "模拟跨源表单提交，比对 sandbox allow-forms 对请求的影响。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    post: "预览 POST 提交",
    get: "预览 GET 提交",
    clearLog: "清空日志",
  },
  log: {
    request: "模拟请求: {method} https://receiver.example.invalid/demo",
    blocked: "模拟结果: 缺少 allow-forms，沙盒阻止表单提交",
    allowed: "模拟结果: allow-forms 允许提交表单",
    cookieNote: "请求是否携带 Cookie 取决于请求上下文和 SameSite 策略。",
  },
  text: { allowForms: "向模拟沙盒添加 allow-forms" },
  explanation: [
    "form submit 可以自由跨 origin 发送。是否形成 CSRF 取决于目标站 cookie 的 SameSite 策略。",
    "如果 <code>sandbox</code> 中没有 <code>allow-forms</code>，submit 会被直接阻止。没有 host allowlist 时，最好不要授予该关键字。",
    "iframe 无法读取外部域响应（SOP），但很多时候“请求到达目标”本身就是攻击。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
