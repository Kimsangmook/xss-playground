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
  title: "img 태그 GET 요청 CSRF",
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
    '가장 오래된 CSRF 형태. <code>&lt;img src="https://target/action?a=b"&gt;</code> 한 줄로 사용자 쿠키와 함께 GET 요청이 날아갑니다.',
    "sandbox 가 빈 값이어도 img 요청은 갑니다. 진짜 막으려면 CSP <code>img-src</code> 또는 HTML 렌더링 단계에서 img 태그 src 호스트 검증이 필요합니다.",
    "타깃이 SameSite=Lax 쿠키를 쓴다면 cross-site GET 으로는 쿠키가 안 붙어 CSRF 영향은 거의 없습니다. 다만 IP 노출, 트래킹 픽셀, internal-only 엔드포인트 핑 정도는 여전히 가능합니다.",
    "참고: 많은 에디터와 CMS 는 img 태그를 일반적으로 허용하므로, 이 공격면을 막으려면 host allowlist 또는 CSP 가 필요합니다.",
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
  title: "img タグ GET リクエスト CSRF",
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
    '最も古い CSRF 形態です。<code>&lt;img src="https://target/action?a=b"&gt;</code> だけでユーザーの cookie とともに GET request が送られます。',
    "sandbox が空でも img request は送られます。止めるには CSP <code>img-src</code>、または HTML 描画時の img src host 検証が必要です。",
    "ターゲットが SameSite=Lax cookie を使う場合、cross-site GET では cookie が付かず CSRF 影響は小さくなります。ただし IP 露出、tracking pixel、internal-only endpoint への ping は残ります。",
    "多くの editor / CMS は img タグを許可するため、この面を閉じるには host allowlist または CSP が必要です。",
  ],
};

const zh: IPageText = {
  title: "img 标签 GET 请求 CSRF",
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
    '最古老的 CSRF 形式：一行 <code>&lt;img src="https://target/action?a=b"&gt;</code> 就足以带着用户 cookie 发出 GET 请求。',
    '即使 <code>sandbox=""</code> 也不会阻止 img 请求。真正的防护需要 CSP <code>img-src</code>，或在 HTML 渲染阶段校验 img src host。',
    "如果目标使用 SameSite=Lax cookie，cross-site GET 通常不会携带 cookie，CSRF 影响较小。但 IP 暴露、tracking pixel、internal-only endpoint ping 仍然可能存在。",
    "许多编辑器和 CMS 默认允许 img 标签，因此需要 host allowlist 或 CSP 来关闭这个攻击面。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
