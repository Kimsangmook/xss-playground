import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const ko: IScenarioPageI18n = {
  title: "미디어 자동 재생 / 자동 전체 화면",
  summary:
    "소리가 나는 영상을 자동 재생하거나 requestFullscreen으로 전체 화면을 점유할 수 있는지 확인합니다.",
  actionsHeading: "실행",
  explanationHeading: "해설",
  buttons: {
    mutedVideo: "영상 자동 재생 (음소거)",
    soundVideo: "영상 자동 재생 (소리)",
    audio: "소리 자동 재생",
    fullscreen: "전체 화면 요청",
    clearLog: "로그 초기화",
  },
  log: {
    tryMuted: "video.play() 시도 (음소거)",
    mutedStarted: "재생 시작 (음소거 상태에서는 보통 허용됩니다)",
    failed: "실패: {message}",
    trySound: "video.play() 시도 (소리 있음)",
    soundStarted: "재생 시작 (사용자 제스처가 없으면 보통 NotAllowedError)",
    blocked: "차단됨: {message}",
    tryAudio: "audio.play() 시도",
    audioStarted: "재생 시작",
    tryFullscreen: "document.documentElement.requestFullscreen() 시도",
    fullscreenStarted: "전체 화면으로 전환했습니다",
    fullscreenBlocked: "차단됨: {message} (사용자 제스처 필요)",
  },
  explanation: [
    "최신 브라우저는 음소거된 자동 재생만 기본으로 허용합니다. 소리가 나는 자동 재생에는 클릭이나 탭 같은 사용자 제스처가 필요합니다.",
    '전체 화면 전환에도 사용자 제스처가 필요합니다. iframe이라면 <code>allow="fullscreen"</code>과 sandbox 정책도 맞아야 동작합니다.',
    "이것만으로는 위험도가 높지 않지만, 전체 화면에 가짜 로그인 폼을 띄우면 사용자를 속이기 쉽습니다.",
  ],
  defense: [
    "iframe의 <code>allow</code> 속성에 <code>autoplay</code>와 <code>fullscreen</code>을 지정하지 않으면, cross-origin iframe은 전체 화면을 쓸 수 없고 소리가 나는 자동 재생 권한도 부모에게서 상속받지 못합니다. <code>allowfullscreen</code> 속성도 필요한 호스트에만 지정하세요.",
    "응답의 <code>Permissions-Policy</code> 헤더에 <code>autoplay=(self), fullscreen=(self)</code>를 설정하면 페이지 전체의 기본값을 정할 수 있습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "Autoplay media / automatic fullscreen",
  summary:
    "Check whether media can autoplay with sound or take over the screen with requestFullscreen.",
  actionsHeading: "Run",
  explanationHeading: "Explanation",
  buttons: {
    mutedVideo: "Autoplay video (muted)",
    soundVideo: "Autoplay video (sound)",
    audio: "Autoplay audio",
    fullscreen: "Request fullscreen",
    clearLog: "Clear log",
  },
  log: {
    tryMuted: "try video.play() (muted)",
    mutedStarted: "playback started (muted usually passes)",
    failed: "failed: {message}",
    trySound: "try video.play() (muted=false)",
    soundStarted: "playback started (usually NotAllowedError without gesture)",
    blocked: "blocked: {message}",
    tryAudio: "try audio.play()",
    audioStarted: "playback started",
    tryFullscreen: "try document.documentElement.requestFullscreen()",
    fullscreenStarted: "entered fullscreen",
    fullscreenBlocked: "blocked: {message} (user gesture required)",
  },
  explanation: [
    "Modern browsers generally allow only muted autoplay. Autoplay with sound requires a user gesture such as a click or tap.",
    'Fullscreen also requires a user gesture. Inside an iframe, it also needs <code>allow="fullscreen"</code> and a sandbox policy that permits it.',
    "On its own the risk is low, but a fake login form shown in fullscreen makes for convincing phishing.",
  ],
  defense: [
    "Unless the iframe's <code>allow</code> attribute lists <code>autoplay</code> and <code>fullscreen</code>, a cross-origin iframe cannot go fullscreen and does not inherit the parent's permission to autoplay with sound. Add the <code>allowfullscreen</code> attribute only for hosts that need it.",
    "A <code>Permissions-Policy</code> response header such as <code>autoplay=(self), fullscreen=(self)</code> sets the default for the whole page.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "メディアの自動再生 / 自動フルスクリーン",
  summary:
    "音声付きの動画を自動再生したり、requestFullscreen で画面全体を占有したりできるか確認します。",
  actionsHeading: "実行",
  explanationHeading: "解説",
  buttons: {
    mutedVideo: "動画を自動再生（ミュート）",
    soundVideo: "動画を自動再生（音声あり）",
    audio: "音声を自動再生",
    fullscreen: "フルスクリーンを要求",
    clearLog: "ログをクリア",
  },
  log: {
    tryMuted: "video.play() を試行（ミュート）",
    mutedStarted: "再生を開始しました（ミュートなら通常は許可されます）",
    failed: "失敗: {message}",
    trySound: "video.play() を試行（音声あり）",
    soundStarted:
      "再生を開始しました（ユーザー操作がなければ通常は NotAllowedError）",
    blocked: "ブロックされました: {message}",
    tryAudio: "audio.play() を試行",
    audioStarted: "再生を開始しました",
    tryFullscreen: "document.documentElement.requestFullscreen() を試行",
    fullscreenStarted: "フルスクリーンに入りました",
    fullscreenBlocked: "ブロックされました: {message}（ユーザー操作が必要）",
  },
  explanation: [
    "モダンブラウザが既定で許可するのは、ミュートした自動再生だけです。音声付きの自動再生には、クリックやタップなどのユーザー操作が必要です。",
    'フルスクリーンにもユーザー操作が必要です。iframe 内ではさらに <code>allow="fullscreen"</code> や sandbox ポリシーが関係します。',
    "単体の危険度は高くありませんが、フルスクリーンに偽のログインフォームを表示すると、ユーザーをだましやすくなります。",
  ],
  defense: [
    "iframe の <code>allow</code> 属性に <code>autoplay</code> と <code>fullscreen</code> を書かなければ、クロスオリジンの iframe はフルスクリーンを使えず、音声付きの自動再生も親の許可を引き継げません。<code>allowfullscreen</code> 属性も、必要なホストにだけ付けてください。",
    "レスポンスの <code>Permissions-Policy</code> ヘッダーに <code>autoplay=(self), fullscreen=(self)</code> を指定すると、ページ全体の既定値を決められます。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "自动播放媒体 / 自动全屏",
  summary: "检查能否自动播放有声视频，或通过 requestFullscreen 占据整个屏幕。",
  actionsHeading: "执行",
  explanationHeading: "说明",
  buttons: {
    mutedVideo: "自动播放视频（静音）",
    soundVideo: "自动播放视频（有声）",
    audio: "自动播放音频",
    fullscreen: "请求全屏",
    clearLog: "清空日志",
  },
  log: {
    tryMuted: "尝试 video.play()（静音）",
    mutedStarted: "已开始播放（静音时通常会被允许）",
    failed: "失败: {message}",
    trySound: "尝试 video.play()（有声）",
    soundStarted: "已开始播放（没有用户手势时通常是 NotAllowedError）",
    blocked: "已拦截: {message}",
    tryAudio: "尝试 audio.play()",
    audioStarted: "已开始播放",
    tryFullscreen: "尝试 document.documentElement.requestFullscreen()",
    fullscreenStarted: "已进入全屏",
    fullscreenBlocked: "已拦截: {message}（需要用户手势）",
  },
  explanation: [
    "现代浏览器默认只允许静音自动播放。有声自动播放需要点击、轻触等用户手势。",
    '全屏同样需要用户手势。在 iframe 中还需要 <code>allow="fullscreen"</code> 以及相应的 sandbox 策略。',
    "单看风险不高，但全屏展示一个假登录表单，就很容易骗过用户。",
  ],
  defense: [
    "只要 iframe 的 <code>allow</code> 属性中不写 <code>autoplay</code> 和 <code>fullscreen</code>，跨源 iframe 就无法使用全屏，也不能继承父页面的有声自动播放许可。<code>allowfullscreen</code> 属性也只给确实需要的站点加。",
    "在响应的 <code>Permissions-Policy</code> 头中设置 <code>autoplay=(self), fullscreen=(self)</code>，即可为整个页面设定默认值。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
