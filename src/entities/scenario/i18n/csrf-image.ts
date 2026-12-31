import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: { fire: string; clearLog: string };
  log: { firing: string; allowed: string; blocked: string };
  text: { restrictSource: string };
  explanation: string[];
}

const ko: IPageText = {
  title: "img 태그를 이용한 GET CSRF",
  summary:
    "이미지 GET 요청을 시뮬레이션하고 CSP img-src 제한에 따른 결과를 비교합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: { fire: "이미지 GET 미리보기", clearLog: "로그 초기화" },
  log: {
    firing: "모의 이미지 GET: {url}",
    allowed: "모의 결과: 출처 제한이 없어 이미지 요청 허용",
    blocked: "모의 결과: CSP img-src가 이미지 출처를 차단",
  },
  text: { restrictSource: "모의 CSP img-src 'self' 적용" },
  explanation: [
    '가장 고전적인 CSRF 기법입니다. <code>&lt;img src="https://target/action?a=b"&gt;</code> 한 줄만으로 사용자 쿠키와 함께 GET 요청이 전송됩니다.',
    "대상이 SameSite=Lax 쿠키를 쓰면 다른 사이트에서 보낸 GET에는 쿠키가 붙지 않아 CSRF 영향이 거의 없습니다. 하지만 IP 노출, 트래킹 픽셀, 내부망 전용 엔드포인트 호출은 여전히 가능합니다.",
  ],
  defense: [
    "sandbox가 빈 값이어도 이미지 요청은 전송됩니다. 막으려면 CSP <code>img-src</code>를 쓰거나, HTML을 출력할 때 img src의 호스트를 검증해야 합니다.",
    "에디터와 CMS는 대부분 img 태그를 허용하므로, 이 공격 표면을 막으려면 호스트 허용 목록이나 CSP가 필요합니다.",
    "상태를 변경하는 요청은 GET으로 받지 마세요. POST에 CSRF 토큰을 요구하면 이미지 요청으로는 실행할 수 없습니다.",
    "외부 이미지를 프록시로 가져와 직접 서빙하면 사용자의 IP와 요청 정보가 외부 호스트에 노출되지 않습니다.",
  ],
};

const en: IPageText = {
  title: "GET CSRF via an img tag",
  summary:
    "Simulate an image GET request and compare the result with and without a CSP img-src restriction.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: { fire: "Preview image GET", clearLog: "Clear log" },
  log: {
    firing: "Simulated image GET: {url}",
    allowed:
      "Simulated result: no source restriction, so the image request goes through",
    blocked: "Simulated result: CSP img-src blocks the image origin",
  },
  text: { restrictSource: "Apply simulated CSP img-src 'self'" },
  explanation: [
    'The oldest CSRF trick in the book: <code>&lt;img src="https://target/action?a=b"&gt;</code> is enough to fire a GET request with the user\'s cookies.',
    "If the target relies on SameSite=Lax cookies, cross-site GETs don't carry them, so CSRF impact is minimal. IP exposure, tracking pixels, and pings to internal-only endpoints are still possible.",
  ],
  defense: [
    'Even <code>sandbox=""</code> does not block img requests. What actually stops them is CSP <code>img-src</code>, or validating the img src host when you render HTML.',
    "Most editors and CMSes allow img tags, so closing this attack surface takes a host allowlist or CSP.",
    "Don't accept state-changing actions over GET. If they require a POST with a CSRF token, an image request can't trigger them.",
    "Fetching external images through a proxy and serving them yourself keeps the user's IP address and request details away from the external host.",
  ],
};

const ja: IPageText = {
  title: "img タグによる GET の CSRF",
  summary:
    "画像の GET リクエストをシミュレーションし、CSP img-src による制限の有無で結果を比較します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: { fire: "画像 GET をプレビュー", clearLog: "ログをクリア" },
  log: {
    firing: "模擬画像 GET: {url}",
    allowed: "模擬結果: 読み込み元の制限がないため画像リクエストを許可",
    blocked: "模擬結果: CSP img-src が画像の読み込み元をブロック",
  },
  text: { restrictSource: "模擬 CSP img-src 'self' を適用" },
  explanation: [
    '最も古典的な CSRF の手口です。<code>&lt;img src="https://target/action?a=b"&gt;</code> の 1 行だけで、ユーザーの Cookie とともに GET リクエストが送られます。',
    "対象が SameSite=Lax の Cookie を使っていれば、別サイトからの GET に Cookie は付かず、CSRF の影響はほとんどありません。ただし、IP アドレスの漏えい、トラッキングピクセル、内部向けエンドポイントへのリクエストは引き続き可能です。",
  ],
  defense: [
    "sandbox が空の値でも画像のリクエストは送られます。止めるには CSP の <code>img-src</code> を使うか、HTML を出力するときに img の src のホストを検証します。",
    "多くのエディタや CMS は img タグを許可しています。この攻撃面をふさぐには、ホストの許可リストか CSP が必要です。",
    "状態を変更する操作は GET で受け付けないでください。POST と CSRF トークンを必須にすれば、画像のリクエストでは実行できません。",
    "外部の画像をプロキシ経由で取得して配信すれば、ユーザーの IP アドレスやリクエスト情報が外部のホストに渡りません。",
  ],
};

const zh: IPageText = {
  title: "利用 img 标签的 GET 型 CSRF",
  summary: "模拟图片 GET 请求，对比 CSP img-src 对请求结果的影响。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: { fire: "预览图片 GET", clearLog: "清空日志" },
  log: {
    firing: "模拟图片 GET: {url}",
    allowed: "模拟结果: 未限制图片来源，请求被放行",
    blocked: "模拟结果: CSP img-src 拦截了该图片来源",
  },
  text: { restrictSource: "应用模拟 CSP img-src 'self'" },
  explanation: [
    '这是最经典的 CSRF 手法。只需一行 <code>&lt;img src="https://target/action?a=b"&gt;</code>，就会带着用户的 Cookie 发出 GET 请求。',
    "如果目标站点使用 SameSite=Lax 的 Cookie，跨站 GET 不会携带 Cookie，CSRF 几乎不起作用。但泄露 IP、埋跟踪像素、请求内网接口仍然可行。",
  ],
  defense: [
    "即使 sandbox 为空值，图片请求也会发出。要阻止它，需要使用 CSP <code>img-src</code>，或在输出 HTML 时校验 img src 的域名。",
    "大多数编辑器和 CMS 都允许 img 标签，因此要靠域名白名单或 CSP 来收敛这个攻击面。",
    "会改变状态的操作不要走 GET。改为 POST 并校验 CSRF token 后，图片请求就无法触发这些操作。",
    "外部图片经由代理拉取后再返回给用户，用户的 IP 和请求信息就不会暴露给外部域名。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
