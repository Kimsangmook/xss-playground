import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: { previewCopy: string; writeText: string; clearLog: string };
  log: {
    hijacked: string;
    write: string;
  };
  text: {
    victim: string;
    hijackValue: string;
    writeValue: string;
  };
  explanation: string[];
}

const ko: IPageText = {
  title: "클립보드 바꿔치기",
  summary:
    "copy 이벤트나 Clipboard API로 복사한 내용이 바뀌는 흐름을 샘플 값으로 시뮬레이션합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    previewCopy: "복사 가로채기 미리보기",
    writeText: "clipboard.writeText() 미리보기",
    clearLog: "로그 초기화",
  },
  log: {
    hijacked: "copy 이벤트 가로채기 예시 → 대체 값: {value}",
    write: "clipboard.writeText() 예시 → 대체 값: {value}",
  },
  text: {
    victim: "원래 복사하려던 샘플 텍스트",
    hijackValue: "복사 가로채기 샘플 값",
    writeValue: "직접 쓰기 샘플 값",
  },
  explanation: [
    "<code>copy</code> 이벤트는 같은 origin의 페이지 안에서는 자유롭게 가로챌 수 있습니다. 사용자는 화면의 텍스트를 복사했다고 생각하지만, 클립보드에는 다른 내용이 들어갈 수 있습니다.",
    "지갑 주소를 비슷하게 생긴 다른 주소로 바꾸거나, 셸 명령어를 위험한 명령어로 바꿔치기하는 데 악용될 수 있습니다.",
    "<code>navigator.clipboard.writeText</code>는 사용자 제스처, 포커스, 권한이 필요해 자동 호출은 보통 차단됩니다.",
  ],
  defense: [
    '<code>sandbox=""</code>이면 JS 실행 자체가 막혀 이 공격도 차단됩니다.',
    "사용자가 복사해 쓰는 주소나 명령어는 외부 임베드가 아니라 서비스 페이지에 직접 표시하세요. <code>copy</code> 이벤트 가로채기는 그 iframe 안에서 복사할 때만 일어납니다.",
    "Chromium 계열 브라우저에서는 iframe의 <code>allow</code> 속성에 <code>clipboard-write</code>가 없으면 다른 origin의 iframe이 <code>navigator.clipboard.writeText</code>를 쓸 수 없습니다.",
  ],
};

const en: IPageText = {
  title: "Clipboard hijack",
  summary:
    "Simulate, with sample values, how a copy handler or the Clipboard API can swap out what the user copied.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    previewCopy: "Preview intercepted copy",
    writeText: "Preview clipboard.writeText()",
    clearLog: "Clear log",
  },
  log: {
    hijacked: "Simulated copy interception → replacement: {value}",
    write: "Simulated clipboard.writeText() → replacement: {value}",
  },
  text: {
    victim: "Original sample text to copy",
    hijackValue: "Intercepted copy sample",
    writeValue: "Direct write sample",
  },
  explanation: [
    "A page can freely intercept the <code>copy</code> event within its own origin. The user thinks they copied the text on screen, but the clipboard ends up holding attacker-controlled content.",
    "Real-world impact: a wallet address swapped for a look-alike, or a shell command replaced with a destructive one.",
    "<code>navigator.clipboard.writeText</code> requires a user gesture, focus, and permissions, so automatic calls are usually blocked.",
  ],
  defense: [
    'With an empty <code>sandbox=""</code>, JavaScript does not run at all, so this attack is blocked too.',
    "Show addresses and commands that people copy on your own page, not inside an external embed. A <code>copy</code> event can only be intercepted when the copy happens inside that iframe.",
    "In Chromium-based browsers, a cross-origin iframe cannot use <code>navigator.clipboard.writeText</code> unless its <code>allow</code> attribute includes <code>clipboard-write</code>.",
  ],
};

const ja: IPageText = {
  title: "クリップボードのすり替え",
  summary:
    "コピーイベントや Clipboard API による内容の書き換えをサンプル値でシミュレーションします。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    previewCopy: "コピーの横取りをプレビュー",
    writeText: "clipboard.writeText() のプレビュー",
    clearLog: "ログをクリア",
  },
  log: {
    hijacked: "模擬のコピー横取り → 置き換え後: {value}",
    write: "模擬の clipboard.writeText() → 置き換え後: {value}",
  },
  text: {
    victim: "元のサンプルテキスト",
    hijackValue: "コピー横取りのサンプル値",
    writeValue: "直接書き込みのサンプル値",
  },
  explanation: [
    "<code>copy</code> イベントは、同一オリジンのページ内であれば自由に横取りできます。画面上のテキストをコピーしたつもりでも、クリップボードには別の内容が入ることがあります。",
    "送金先アドレスをよく似た別のアドレスにすり替えたり、シェルコマンドを危険なコマンドに差し替えたりする悪用が考えられます。",
    "<code>navigator.clipboard.writeText</code> はユーザー操作、フォーカス、権限が必要なため、自動呼び出しは通常ブロックされます。",
  ],
  defense: [
    '<code>sandbox=""</code> なら JS が止まるため、この攻撃もブロックされます。',
    "コピーして使うアドレスやコマンドは、外部の埋め込みではなく自サイトのページに直接表示してください。<code>copy</code> イベントの横取りは、その iframe 内でコピーしたときにだけ起こります。",
    "Chromium 系のブラウザでは、iframe の <code>allow</code> 属性に <code>clipboard-write</code> がなければ、クロスオリジンの iframe は <code>navigator.clipboard.writeText</code> を使えません。",
  ],
};

const zh: IPageText = {
  title: "剪贴板劫持",
  summary: "使用示例值模拟复制事件或 Clipboard API 替换复制内容的过程。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    previewCopy: "预览复制劫持",
    writeText: "预览 clipboard.writeText()",
    clearLog: "清空日志",
  },
  log: {
    hijacked: "模拟复制劫持 → 替换值: {value}",
    write: "模拟 clipboard.writeText() → 替换值: {value}",
  },
  text: {
    victim: "原始复制示例文本",
    hijackValue: "复制劫持示例值",
    writeValue: "直接写入示例值",
  },
  explanation: [
    "页面可以随意拦截同源范围内的 <code>copy</code> 事件。用户以为复制的是页面上的文字，剪贴板里却可能是别的内容。",
    "攻击者可以把钱包地址换成长得很像的另一个地址，或把 shell 命令换成危险命令。",
    "<code>navigator.clipboard.writeText</code> 需要用户手势、焦点和权限，因此自动调用通常会被拦截。",
  ],
  defense: [
    '设为 <code>sandbox=""</code> 时 JS 根本不会执行，这种攻击也就无从发生。',
    "供用户复制的地址和命令，应直接展示在自己的页面上，不要放在外部嵌入内容里。<code>copy</code> 事件只有在该 iframe 内复制时才会被拦截。",
    "在 Chromium 系浏览器中，如果 iframe 的 <code>allow</code> 属性中没有 <code>clipboard-write</code>，跨源 iframe 就无法调用 <code>navigator.clipboard.writeText</code>。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
