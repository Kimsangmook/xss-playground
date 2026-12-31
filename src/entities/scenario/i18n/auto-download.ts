import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

interface IPageText extends IScenarioPageI18n {
  actionsHeading: string;
  explanationHeading: string;
  buttons: {
    blob: string;
    dataUrl: string;
    locationInfo: string;
    clearLog: string;
  };
  log: {
    tryBlob: string;
    blobDone: string;
    tryData: string;
    dataDone: string;
    tryLocation: string;
    locationNote: string;
  };
  explanation: string[];
}

const ko: IPageText = {
  title: "자동 다운로드",
  summary:
    "사용자 클릭 없이 파일 다운로드를 시작할 수 있는지 download 속성, Blob URL, data URL로 확인합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    blob: "Blob 자동 다운로드",
    dataUrl: "data URL 자동 다운로드",
    locationInfo: "location.href 다운로드 (설명만)",
    clearLog: "로그 초기화",
  },
  log: {
    tryBlob: "시도: Blob URL + a.download를 코드로 클릭",
    blobDone: "Blob 다운로드를 요청했습니다",
    tryData: "시도: data: URL + a.download",
    dataDone: "data URL 다운로드를 요청했습니다",
    tryLocation: "시도: location.href = 첨부파일 URL (자기 origin 안)",
    locationNote:
      "실제 공격에서는 서버가 Content-Disposition: attachment 헤더로 다운로드를 강제합니다. 이 화면에서는 재현하지 않습니다.",
  },
  explanation: [
    "최신 브라우저는 사용자 제스처 없이 반복되는 다운로드를 차단하지만, 첫 번째는 보통 허용합니다. 신뢰하던 페이지에서 출처 모를 파일이 다운로드되는 것만으로도 피싱에 악용될 수 있습니다.",
  ],
  defense: [
    '<code>sandbox="allow-scripts"</code>에서는 a.click()이 동작해도 <code>a.download</code> 다운로드는 보통 차단됩니다. 허용하려면 <code>allow-downloads</code>가 필요합니다.',
    "임의의 호스트를 로드하는 iframe에는 sandbox를 적용하고 <code>allow-downloads</code>는 부여하지 마세요. sandbox가 없는 iframe의 다운로드는 부모 페이지가 막을 수 없습니다.",
  ],
};

const en: IPageText = {
  title: "Auto-download trigger",
  summary:
    "Check whether a file download can start without a user click, using the download attribute, Blob URLs, or data URLs.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    blob: "Blob auto-download",
    dataUrl: "data URL auto-download",
    locationInfo: "location.href download (info only)",
    clearLog: "Clear log",
  },
  log: {
    tryBlob: "try: Blob URL + a.download programmatic click",
    blobDone: "Blob download triggered",
    tryData: "try: data: URL + a.download",
    dataDone: "data URL download triggered",
    tryLocation: "try: location.href = attachment URL (same-origin only)",
    locationNote:
      "Real attacks rely on the server sending Content-Disposition: attachment. This demo doesn’t reproduce that.",
  },
  explanation: [
    "Modern browsers limit repeated downloads without a user gesture, but the first one usually passes. An unexpected file download from a page the user trusts is enough to kick off a phishing attack.",
  ],
  defense: [
    'With <code>sandbox="allow-scripts"</code>, a.click() still works, but downloads triggered through <code>a.download</code> are usually blocked unless <code>allow-downloads</code> is also granted.',
    "Sandbox any iframe that loads arbitrary hosts, and don’t grant <code>allow-downloads</code>. The parent page cannot stop downloads from an iframe that has no sandbox.",
  ],
};

const ja: IPageText = {
  title: "自動ダウンロード",
  summary:
    "download 属性、Blob URL、data URL を使い、ユーザーのクリックなしでファイルのダウンロードを開始できるか確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    blob: "Blob 自動ダウンロード",
    dataUrl: "data URL 自動ダウンロード",
    locationInfo: "location.href ダウンロード（説明のみ）",
    clearLog: "ログをクリア",
  },
  log: {
    tryBlob: "試行: Blob URL + a.download をコードでクリック",
    blobDone: "Blob のダウンロードを要求しました",
    tryData: "試行: data: URL + a.download",
    dataDone: "data URL のダウンロードを要求しました",
    tryLocation: "試行: location.href = 添付ファイルの URL（同一オリジン内）",
    locationNote:
      "実際の攻撃では、サーバーが Content-Disposition: attachment ヘッダーでダウンロードを強制します。このページでは再現しません。",
  },
  explanation: [
    "モダンブラウザはユーザー操作を伴わない連続ダウンロードを制限しますが、最初の 1 回は許可されることがほとんどです。信頼しているページで身に覚えのないファイルがダウンロードされるだけでも、フィッシングに悪用されかねません。",
  ],
  defense: [
    '<code>sandbox="allow-scripts"</code> では a.click() が動いても、<code>a.download</code> によるダウンロードは通常ブロックされます。許可するには <code>allow-downloads</code> が必要です。',
    "任意のホストを読み込む iframe には sandbox を付け、<code>allow-downloads</code> は付けないでください。sandbox のない iframe のダウンロードを親ページから止めることはできません。",
  ],
};

const zh: IPageText = {
  title: "自动下载",
  summary:
    "检查能否利用 download 属性、Blob URL 或 data URL，在用户没有点击的情况下触发文件下载。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    blob: "Blob 自动下载",
    dataUrl: "data URL 自动下载",
    locationInfo: "location.href 下载（仅说明）",
    clearLog: "清空日志",
  },
  log: {
    tryBlob: "尝试: Blob URL + a.download，用代码触发点击",
    blobDone: "已触发 Blob 下载",
    tryData: "尝试: data: URL + a.download",
    dataDone: "已触发 data URL 下载",
    tryLocation: "尝试: location.href = 附件 URL（同源）",
    locationNote:
      "真实攻击中，服务器会通过 Content-Disposition: attachment 响应头强制下载。本页面不复现这一步。",
  },
  explanation: [
    "现代浏览器会限制没有用户手势的连续下载，但第一次通常会放行。在用户信任的页面里突然下载一个来历不明的文件，这本身就足以被用来钓鱼。",
  ],
  defense: [
    '在 <code>sandbox="allow-scripts"</code> 下，a.click() 可以运行，但 <code>a.download</code> 下载通常会被拦截。要放行需加上 <code>allow-downloads</code>。',
    "会加载任意站点的 iframe 要加上 sandbox，并且不要授予 <code>allow-downloads</code>。没有 sandbox 的 iframe 发起的下载，父页面无法阻止。",
  ],
};

export const I18N: Record<Locale, IPageText> = { ko, en, ja, zh };
