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
  title: "클립보드 hijack",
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
    "<code>copy</code> 이벤트는 자기 origin 페이지 안에서 자유롭게 가로챌 수 있습니다. 사용자가 서비스 콘텐츠 안의 일부 텍스트를 복사한 줄 알았는데 실제 클립보드에는 다른 내용이 들어갈 수 있습니다.",
    "공격 가치 예시: 송금 주소를 비슷한 형태의 다른 주소로 갈아 끼우기, 쉘 명령어를 위험한 명령어로 바꾸기.",
    "<code>navigator.clipboard.writeText</code> 는 사용자 제스처 + 포커스 + permissions 가 필요해서 자동 호출은 보통 차단됩니다.",
    'sandbox 빈 값(<code>sandbox=""</code>) 이면 JS 가 막혀서 이 공격도 차단됩니다.',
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
    'With <code>sandbox=""</code> (empty), JS is blocked entirely, so this attack stops too.',
  ],
};

const ja: IPageText = {
  title: "クリップボード hijack",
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
    hijacked: "模擬コピー傍受 → 置き換え: {value}",
    write: "模擬 clipboard.writeText() → 置き換え: {value}",
  },
  text: {
    victim: "元のサンプルテキスト",
    hijackValue: "コピー傍受のサンプル値",
    writeValue: "直接書き込みのサンプル値",
  },
  explanation: [
    "<code>copy</code> イベントは iframe 自身の origin 内で自由に横取りできます。ユーザーがサービス内のテキストをコピーしたつもりでも、実際のクリップボードは攻撃者の内容になります。",
    "実攻撃の価値: 送金先アドレスを似た別アドレスに差し替える、シェルコマンドを危険なコマンドに置き換えるなど。",
    "<code>navigator.clipboard.writeText</code> はユーザー操作、フォーカス、権限が必要なため、自動呼び出しは通常ブロックされます。",
    '<code>sandbox=""</code> なら JS 自体がブロックされ、この攻撃も止まります。',
  ],
};

const zh: IPageText = {
  title: "剪贴板劫持",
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
    "<code>copy</code> 事件可以在 iframe 自身 origin 内被自由拦截。用户以为复制了服务内容，实际剪贴板可能变成攻击者内容。",
    "真实攻击价值包括：把转账地址换成相似地址，或把 shell 命令替换成危险命令。",
    "<code>navigator.clipboard.writeText</code> 需要用户手势、焦点和权限，因此自动调用通常会被阻止。",
    '使用 <code>sandbox=""</code> 时 JS 被完全阻止，此攻击也会停止。',
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
