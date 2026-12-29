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
    "복사 이벤트나 Clipboard API가 복사할 내용을 바꾸는 흐름을 가상 값으로 시뮬레이션합니다.",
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
    victim: "원래 복사할 예시 텍스트",
    hijackValue: "복사 가로채기 예시 값",
    writeValue: "직접 쓰기 예시 값",
  },
  explanation: [
    "<code>copy</code> 이벤트는 자기 origin의 페이지 안에서 자유롭게 가로챌 수 있습니다. 사용자는 화면의 텍스트를 복사했다고 생각하지만, 클립보드에는 다른 내용이 들어갈 수 있습니다.",
    "송금 주소를 비슷하게 생긴 다른 주소로 바꾸거나, 셸 명령어를 위험한 명령어로 바꾸는 데 악용될 수 있습니다.",
    "<code>navigator.clipboard.writeText</code>는 사용자 동작, 포커스, 권한이 필요해 자동 호출은 보통 차단됩니다.",
  ],
  defense: [
    '<code>sandbox=""</code>이면 JS가 막혀 이 공격도 차단됩니다.',
    "복사해서 쓸 주소나 명령어는 외부 임베드가 아닌 서비스 화면에 직접 표시하세요. <code>copy</code> 이벤트 가로채기는 그 iframe 안에서 복사할 때만 일어납니다.",
    "Chromium 계열 브라우저에서는 iframe의 <code>allow</code> 속성에 <code>clipboard-write</code>가 없으면 다른 origin의 iframe이 <code>navigator.clipboard.writeText</code>를 쓸 수 없습니다.",
  ],
};

const en: IPageText = {
  title: "Clipboard hijack",
  summary:
    "Simulate how a copy handler or the Clipboard API can replace copied content using sample values.",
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
    "The <code>copy</code> event can be intercepted inside the iframe's own origin. The user thinks they copied something from the parent page but the clipboard ends up with attacker content.",
    "Real attack value: swap a wallet address for a similar-looking one, or replace a shell command with a destructive variant.",
    "<code>navigator.clipboard.writeText</code> requires a user gesture, focus, and permissions, so automatic calls are usually blocked.",
  ],
  defense: [
    'With <code>sandbox=""</code> (empty), JS is blocked entirely, so this attack stops too.',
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
    previewCopy: "コピーの傍受をプレビュー",
    writeText: "clipboard.writeText() のプレビュー",
    clearLog: "ログをクリア",
  },
  log: {
    hijacked: "模擬のコピー傍受 → 置き換え後: {value}",
    write: "模擬の clipboard.writeText() → 置き換え後: {value}",
  },
  text: {
    victim: "元のサンプルテキスト",
    hijackValue: "コピー傍受のサンプル値",
    writeValue: "直接書き込みのサンプル値",
  },
  explanation: [
    "<code>copy</code> イベントは、自分のオリジンのページ内で自由に横取りできます。画面の文字をコピーしたつもりでも、クリップボードには別の内容が入ることがあります。",
    "送金先アドレスをよく似た別のアドレスに変えたり、シェルコマンドを危険なコマンドに変えたりする悪用が考えられます。",
    "<code>navigator.clipboard.writeText</code> はユーザー操作、フォーカス、権限が必要なため、自動呼び出しは通常ブロックされます。",
  ],
  defense: [
    '<code>sandbox=""</code> なら JS が止まるため、この攻撃もブロックされます。',
    "コピーして使うアドレスやコマンドは、外部の埋め込みではなくサービスの画面に直接表示してください。<code>copy</code> イベントの横取りは、その iframe 内でコピーしたときにだけ起こります。",
    "Chromium 系のブラウザーでは、iframe の <code>allow</code> 属性に <code>clipboard-write</code> がなければ、異なるオリジンの iframe は <code>navigator.clipboard.writeText</code> を使えません。",
  ],
};

const zh: IPageText = {
  title: "替换剪贴板内容",
  summary: "使用示例值模拟复制事件或 Clipboard API 替换复制内容的过程。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    previewCopy: "预览复制拦截",
    writeText: "预览 clipboard.writeText()",
    clearLog: "清空日志",
  },
  log: {
    hijacked: "模拟复制拦截 → 替换值: {value}",
    write: "模拟 clipboard.writeText() → 替换值: {value}",
  },
  text: {
    victim: "原始复制示例文本",
    hijackValue: "复制拦截示例值",
    writeValue: "直接写入示例值",
  },
  explanation: [
    "<code>copy</code> 事件可以在自己源的页面中被自由拦截。用户以为复制了页面上的文字，剪贴板中却可能是其他内容。",
    "攻击者可能把转账地址换成相似的地址，或把 shell 命令换成危险命令。",
    "<code>navigator.clipboard.writeText</code> 需要用户操作、焦点和权限，因此自动调用通常会被拦截。",
  ],
  defense: [
    '设为 <code>sandbox=""</code> 时 JS 会被阻止，此攻击也会被拦截。',
    "需要复制使用的地址和命令，应直接显示在服务页面上，而不是外部嵌入内容中。<code>copy</code> 事件只有在该 iframe 内复制时才会被拦截。",
    "在 Chromium 系浏览器中，iframe 的 <code>allow</code> 属性没有 <code>clipboard-write</code> 时，跨源 iframe 无法使用 <code>navigator.clipboard.writeText</code>。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
