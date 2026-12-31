import type { Locale } from "@/shared/config";

const SAMPLE_REFERRER = "https://host.example.invalid/example";
const SAMPLE_ENDPOINT = "https://receiver.example.invalid/demo";

const TEXT = {
  ko: {
    textMessage: "텍스트 메시지",
    authEvent: "인증 이벤트",
    routeEvent: "라우트 변경 이벤트",
    resizeEvent: "리사이즈 이벤트",
    demoParent: "가상 부모 창",
    demoMessage: "예시 메시지",
    download: "Blob 다운로드",
    downloadPreview: "다운로드 미리보기",
    playback: "음소거 재생 미리보기",
    fullscreen: "전체화면 미리보기",
    permission: "권한 요청 미리보기",
    pushState: "히스토리 추가",
    entries: "예시 히스토리 10개 추가",
    historyBack: "뒤로가기 미리보기",
    newEntry: "뒤로가기 후 예시 히스토리 추가",
    testAccess: "접근 확인",
    crossOrigin: "cross-origin이라 차단됨",
    form: "폼 POST",
    sampleData: "예시 데이터",
    beacon: "sendBeacon 미리보기",
    fetch: "fetch POST 미리보기",
    image: "이미지 GET",
    parentSession: "부모 창 세션",
    storage: "스토리지 키",
    demoStorage: "예시 스토리지",
    listener: "메시지 리스너",
    ignored: "신뢰하지 않는 origin이라 무시됨",
  },
  en: {
    textMessage: "Text message",
    authEvent: "Auth event",
    routeEvent: "Route change event",
    resizeEvent: "Resize event",
    demoParent: "simulated parent window",
    demoMessage: "sample message",
    download: "Blob download",
    downloadPreview: "download preview",
    playback: "Muted playback preview",
    fullscreen: "Fullscreen preview",
    permission: "Permission prompt preview",
    pushState: "Add history entries",
    entries: "push 10 simulated entries",
    historyBack: "Preview back navigation",
    newEntry: "add a simulated entry after going back",
    testAccess: "Check access",
    crossOrigin: "blocked (cross-origin)",
    form: "Form POST",
    sampleData: "sample data",
    beacon: "Preview sendBeacon",
    fetch: "Preview fetch POST",
    image: "Image GET",
    parentSession: "Parent window session",
    storage: "Storage keys",
    demoStorage: "simulated storage",
    listener: "Message listener",
    ignored: "ignored (untrusted origin)",
  },
  ja: {
    textMessage: "テキストメッセージ",
    authEvent: "認証イベント",
    routeEvent: "ルート変更イベント",
    resizeEvent: "サイズ変更イベント",
    demoParent: "ダミーの親ウィンドウ",
    demoMessage: "サンプルメッセージ",
    download: "Blob のダウンロード",
    downloadPreview: "ダウンロードのプレビュー",
    playback: "ミュート再生のプレビュー",
    fullscreen: "フルスクリーンのプレビュー",
    permission: "許可ダイアログのプレビュー",
    pushState: "履歴を追加",
    entries: "ダミーの履歴を 10 件追加",
    historyBack: "戻る操作のプレビュー",
    newEntry: "戻る操作の後にダミーの履歴を追加",
    testAccess: "アクセスを確認",
    crossOrigin: "クロスオリジンのためブロック",
    form: "フォームの POST",
    sampleData: "サンプルデータ",
    beacon: "sendBeacon のプレビュー",
    fetch: "fetch POST のプレビュー",
    image: "画像の GET",
    parentSession: "親ウィンドウのセッション",
    storage: "ストレージキー",
    demoStorage: "ダミーのストレージ",
    listener: "メッセージリスナー",
    ignored: "信頼していないオリジンのため無視",
  },
  zh: {
    textMessage: "文本消息",
    authEvent: "认证事件",
    routeEvent: "路由变更事件",
    resizeEvent: "尺寸变化事件",
    demoParent: "模拟父窗口",
    demoMessage: "示例消息",
    download: "Blob 下载",
    downloadPreview: "下载预览",
    playback: "静音播放预览",
    fullscreen: "全屏预览",
    permission: "权限请求预览",
    pushState: "添加历史记录",
    entries: "添加 10 条模拟记录",
    historyBack: "预览后退操作",
    newEntry: "后退后添加一条模拟记录",
    testAccess: "测试访问",
    crossOrigin: "跨源访问已被拦截",
    form: "表单 POST",
    sampleData: "示例数据",
    beacon: "预览 sendBeacon",
    fetch: "预览 fetch POST",
    image: "图片 GET",
    parentSession: "父窗口会话",
    storage: "存储键",
    demoStorage: "模拟存储",
    listener: "消息监听器",
    ignored: "源不可信，消息已忽略",
  },
} as const;

const examples = (locale: Locale) => {
  const t = TEXT[locale];
  return {
    "post-message": {
      [t.textMessage]: `postMessage → ${t.demoParent}: "${t.demoMessage}"`,
      [t.authEvent]: `postMessage → ${t.demoParent}: {"type":"DEMO_AUTH"}`,
      [t.routeEvent]: `postMessage → ${t.demoParent}: {"type":"DEMO_NAVIGATION"}`,
      [t.resizeEvent]: `postMessage → ${t.demoParent}: {"type":"DEMO_RESIZE"}`,
    },
    "auto-download": {
      [t.download]: `Blob → demo-file.txt → ${t.downloadPreview}`,
    },
    "autoplay-media": {
      [t.playback]: `video.play() → ${t.playback}`,
      [t.fullscreen]: `requestFullscreen() → ${t.fullscreen}`,
    },
    "notification-permission": {
      [t.permission]: `Notification.requestPermission() → ${t.permission}`,
    },
    "history-pollution": {
      [t.pushState]: `history.pushState() → ${t.entries}`,
      [t.historyBack]: `popstate → ${t.newEntry}`,
    },
    "sop-probe": Object.fromEntries(
      ["parent.document", "parent.location.href", "parent.localStorage"].map(
        api => [
          `${t.testAccess}: ${api}`,
          `${api} → SecurityError · ${t.crossOrigin}`,
        ]
      )
    ),
    "form-auto-submit": {
      [t.form]: `${t.form} → ${SAMPLE_ENDPOINT} → ${t.sampleData}`,
    },
    "beacon-exfil": {
      [t.beacon]: `sendBeacon → ${SAMPLE_ENDPOINT} · referrer=${SAMPLE_REFERRER}`,
      [t.fetch]: `fetch POST → ${SAMPLE_ENDPOINT} · referrer=${SAMPLE_REFERRER}`,
    },
    "csrf-image": {
      [t.image]: `img.src → GET ${SAMPLE_ENDPOINT}`,
    },
    "token-exfil": {
      [t.parentSession]: `parent.localStorage → SecurityError · ${t.crossOrigin}`,
      [t.storage]: `${t.demoStorage} → ["sample-preference"]`,
    },
    "parent-message-listener-probe": {
      [t.listener]: `postMessage → ${t.listener} → ${t.ignored}`,
    },
  };
};

export type ExampleSlug = keyof ReturnType<typeof examples>;

export const getSimulationExamples = (slug: ExampleSlug, locale: Locale) =>
  examples(locale)[slug];
