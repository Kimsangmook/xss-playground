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
  title: "이미지 태그로 보내는 GET CSRF",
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
    '가장 오래된 CSRF 방식입니다. <code>&lt;img src="https://target/action?a=b"&gt;</code> 한 줄만으로 사용자 쿠키와 함께 GET 요청이 전송됩니다.',
    "sandbox가 빈 값이어도 이미지 요청은 전송됩니다. 막으려면 CSP <code>img-src</code>를 쓰거나, HTML을 출력할 때 img src의 호스트를 검증해야 합니다.",
    "대상이 SameSite=Lax 쿠키를 쓰면 다른 사이트에서 보낸 GET에는 쿠키가 붙지 않아 CSRF 영향이 거의 없습니다. 하지만 IP 노출, 추적 픽셀, 내부 전용 주소 호출은 여전히 가능합니다.",
    "많은 에디터와 CMS가 img 태그를 허용하므로, 이 공격면을 막으려면 호스트 허용 목록이나 CSP가 필요합니다.",
  ],
};

const en: IPageText = {
  title: "img-tag GET request CSRF",
  summary:
    "Simulate an image GET request and compare how CSP img-src controls the result.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: { fire: "Preview image GET", clearLog: "Clear log" },
  log: {
    firing: "Simulated image GET: {url}",
    allowed:
      "Simulated result: the image request is allowed with unrestricted sources",
    blocked: "Simulated result: CSP img-src blocks the image origin",
  },
  text: { restrictSource: "Apply simulated CSP img-src 'self'" },
  explanation: [
    'The oldest CSRF shape: <code>&lt;img src="https://target/action?a=b"&gt;</code> is enough to fire a GET request with the user\'s cookies.',
    'Even <code>sandbox=""</code> does not block img requests. Real defense is CSP <code>img-src</code> or host validation on img src during HTML rendering.',
    "If the target relies on SameSite=Lax cookies, cross-site GETs do not carry them, so CSRF impact is minimal. IP exposure, tracking pixels, and pings to internal-only endpoints are still possible.",
    "Note: most editors and CMSes allow img tags freely, so this surface needs a host allowlist or CSP to close.",
  ],
};

const ja: IPageText = {
  title: "画像タグで送る GET の CSRF",
  summary:
    "画像の GET リクエストを模擬し、CSP img-src による制限の結果を比較します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: { fire: "画像 GET をプレビュー", clearLog: "ログをクリア" },
  log: {
    firing: "模擬画像 GET: {url}",
    allowed: "模擬結果: 配信元の制限がないため画像リクエストを許可",
    blocked: "模擬結果: CSP img-src が画像の配信元をブロック",
  },
  text: { restrictSource: "模擬 CSP img-src 'self' を適用" },
  explanation: [
    '最も古い CSRF の手口です。<code>&lt;img src="https://target/action?a=b"&gt;</code> の 1 行だけで、ユーザーの Cookie とともに GET リクエストが送られます。',
    "sandbox が空の値でも画像のリクエストは送られます。止めるには CSP の <code>img-src</code> を使うか、HTML を出力するときに img の src のホストを検証します。",
    "対象が SameSite=Lax の Cookie を使っていれば、別サイトからの GET に Cookie は付かず、CSRF の影響はほとんどありません。ただし、IP アドレスの露出、トラッキングピクセル、内部専用アドレスの呼び出しは引き続き可能です。",
    "多くのエディターや CMS が img タグを許可しています。この攻撃面をふさぐには、ホストの許可リストか CSP が必要です。",
  ],
};

const zh: IPageText = {
  title: "用图片标签发送 GET 的 CSRF",
  summary: "模拟图片 GET 请求，对比 CSP img-src 对请求结果的影响。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: { fire: "预览图片 GET", clearLog: "清空日志" },
  log: {
    firing: "模拟图片 GET: {url}",
    allowed: "模拟结果: 图片来源未受限制，请求获准",
    blocked: "模拟结果: CSP img-src 阻止了图片来源",
  },
  text: { restrictSource: "应用模拟 CSP img-src 'self'" },
  explanation: [
    '这是最古老的 CSRF 方式。只需一行 <code>&lt;img src="https://target/action?a=b"&gt;</code>，就会带着用户的 Cookie 发出 GET 请求。',
    "即使 sandbox 为空值，图片请求也会发出。要阻止它，需要使用 CSP <code>img-src</code>，或在输出 HTML 时校验 img src 的主机。",
    "如果目标使用 SameSite=Lax 的 Cookie，跨站 GET 不会携带 Cookie，CSRF 几乎没有影响。但仍可能暴露 IP、加载跟踪像素或访问仅限内部的地址。",
    "许多编辑器和 CMS 允许 img 标签，因此需要主机允许列表或 CSP 来封住这个攻击面。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
