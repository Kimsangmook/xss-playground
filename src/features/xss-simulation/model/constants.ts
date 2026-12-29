import type { Locale } from "@/shared/config";
import type {
  FilterMode,
  IFlowToggles,
  IScenarioPreset,
  ISimText,
  ISimWindow,
  RenderContext,
  TFlowStep,
  WindowId,
} from "./types";

export const MIN_WINDOW_WIDTH = 260;
export const MIN_WINDOW_HEIGHT = 180;

const label = (ko: string, en: string, ja: string, zh: string) => ({
  ko,
  en,
  ja,
  zh,
});

const KO_TEXT: ISimText = {
  title: "XSS 흐름 시뮬레이터",
  subtitle: "입력, 저장, 렌더링 흐름 살펴보기",
  guide: "예시를 선택하거나 편집한 다음 전송하여 흐름을 확인하세요.",
  resultRule:
    "입력은 텍스트로만 표시되며 코드 실행이나 외부 요청은 발생하지 않습니다.",
  reset: "흐름과 배치 초기화",
  submit: "전송",
  payloadDeck: "예시 모음",
  renderComposer: "렌더링 설정",
  flowPresets: "흐름",
  toggles: "처리 단계",
  renderContext: "출력 위치",
  filterMode: "필터 실험",
  filterHint: "문자열 제거는 취약한 예시이며 안전한 방어가 아닙니다.",
  lastEvent: "예상 결과",
  idle: "전송 대기 중",
  safeRender: "텍스트 모드에서는 입력이 마크업으로 해석되지 않습니다.",
  attackInput: "공격자 입력",
  database: "DB 서버",
  serverRender: "프런트 서버 렌더링",
  frontClient: "브라우저",
  rawPayload: "원본 입력",
  storedRecord: "저장된 값",
  serverOutput: "렌더 결과 HTML",
  emptyDb: "DB 저장 생략",
  activePath: "흐름 실행 중",
  modeledOutput: "모델이 생성한 소스",
  observedOutput: "실제 표시 결과 · 소스가 텍스트로 표시됩니다.",
  customResult: "삽입 지점의 컨텍스트와 출력 방식을 비교하세요.",
  flowProgress: "데이터 흐름",
  allowNavigation: "모의 페이지 이동 허용",
  navigationFrom: "출발 URL",
  navigationTo: "로컬 모의 도착지",
  navigationAllowed: "모의 이동 허용",
  navigationBlocked: "모의 이동 차단",
  addressBar: "주소창",
  renderFunction: "렌더링 함수",
};

const EN_TEXT: ISimText = {
  title: "XSS Flow Simulator",
  subtitle: "Trace input through storage and rendering",
  guide: "Choose or edit an example, then submit it to trace the flow.",
  resultRule:
    "The simulator displays input as text without executing code or making external requests.",
  reset: "Reset flow and layout",
  submit: "Submit",
  payloadDeck: "Examples",
  renderComposer: "Rendering options",
  flowPresets: "Flow",
  toggles: "Processing steps",
  renderContext: "Output position",
  filterMode: "Filter experiment",
  filterHint: "String removal is a weak example, not a safe defense.",
  lastEvent: "Expected result",
  idle: "Ready to submit",
  safeRender: "Text mode treats input as text.",
  attackInput: "Attacker input",
  database: "DB server",
  serverRender: "Front-end server rendering",
  frontClient: "Browser",
  rawPayload: "Source input",
  storedRecord: "Stored value",
  serverOutput: "Rendered HTML",
  emptyDb: "Database skipped",
  activePath: "Running the flow",
  modeledOutput: "Modeled source",
  observedOutput: "Observed display · the source appears as text.",
  customResult: "Compare the insertion context and the output mode.",
  flowProgress: "Data flow",
  allowNavigation: "Allow simulated navigation",
  navigationFrom: "Source URL",
  navigationTo: "Local simulation destination",
  navigationAllowed: "Simulated navigation allowed",
  navigationBlocked: "Simulated navigation blocked",
  addressBar: "Address bar",
  renderFunction: "Render function",
};

const JA_TEXT: ISimText = {
  subtitle: "入力から保存、レンダリングまでを確認",
  guide: "例を選択または編集し、送信してフローを確認します。",
  resultRule:
    "入力はテキストとして表示されます。コードの実行や外部へのリクエストは行いません。",
  reset: "フローと配置をリセット",
  submit: "送信",
  flowPresets: "フロー",
  toggles: "処理の段階",
  renderContext: "出力位置",
  filterMode: "フィルターの実験",
  filterHint: "文字列除去は脆弱な例であり、安全な防御ではありません。",
  lastEvent: "想定される結果",
  attackInput: "攻撃者の入力",
  database: "DB サーバー",
  serverRender: "フロントサーバーの描画",
  frontClient: "ブラウザー",
  storedRecord: "保存された値",
  activePath: "フロー実行中",
  idle: "送信待ち",
  modeledOutput: "モデル上のソース",
  observedOutput: "実際の表示 · ソースはテキストとして表示されます。",
  customResult: "挿入先のコンテキストと出力方式を比較してください。",
  flowProgress: "データフロー",
  safeRender: "テキストモードは入力をテキストとして扱います。",
  payloadDeck: "サンプル",
  rawPayload: "元の入力",
  allowNavigation: "模擬ページ遷移を許可",
  navigationFrom: "遷移元 URL",
  navigationTo: "ローカルの模擬遷移先",
  navigationAllowed: "模擬ページ遷移を許可しました",
  navigationBlocked: "模擬ページ遷移をブロックしました",
  title: "XSS フローシミュレーター",
  renderComposer: "描画の設定",
  serverOutput: "描画結果の HTML",
  emptyDb: "DB への保存を省略",
  addressBar: "アドレスバー",
  renderFunction: "描画関数",
};

const ZH_TEXT: ISimText = {
  subtitle: "跟踪输入、存储和渲染流程",
  guide: "选择或编辑示例，然后提交以查看流程。",
  resultRule: "输入以文本显示，模拟器不会执行代码或发起外部请求。",
  reset: "重置流程和布局",
  submit: "提交",
  filterMode: "过滤实验",
  filterHint: "字符串删除只是薄弱示例，不是安全防护。",
  attackInput: "攻击者输入",
  database: "数据库服务器",
  serverRender: "前端服务器渲染",
  frontClient: "浏览器",
  storedRecord: "已保存的值",
  activePath: "流程运行中",
  lastEvent: "预期结果",
  idle: "等待提交",
  modeledOutput: "模拟生成的源文本",
  observedOutput: "实际显示 · 源内容以文本显示。",
  customResult: "对比插入上下文与输出方式。",
  flowProgress: "数据流",
  safeRender: "文本模式将输入作为纯文本处理。",
  payloadDeck: "示例",
  rawPayload: "原始输入",
  allowNavigation: "允许模拟导航",
  navigationFrom: "来源网址",
  navigationTo: "本地模拟目标地址",
  navigationAllowed: "模拟导航已允许",
  navigationBlocked: "模拟导航已阻止",
  title: "XSS 流程模拟器",
  renderComposer: "渲染设置",
  flowPresets: "流程",
  toggles: "处理步骤",
  renderContext: "输出位置",
  serverOutput: "渲染结果 HTML",
  emptyDb: "跳过数据库保存",
  addressBar: "地址栏",
  renderFunction: "渲染函数",
};

export const SIM_TEXT: Record<Locale, ISimText> = {
  ko: KO_TEXT,
  en: EN_TEXT,
  ja: JA_TEXT,
  zh: ZH_TEXT,
};

export const SCENARIO_PRESETS: IScenarioPreset[] = [
  {
    label: label("저장형 XSS", "Stored XSS", "蓄積型 XSS", "存储型 XSS"),
    toggles: { dbSave: true, serverRender: true, unsafeSink: true },
  },
  {
    label: label("반사형 XSS", "Reflected XSS", "反射型 XSS", "反射型 XSS"),
    toggles: { dbSave: false, serverRender: true, unsafeSink: true },
  },
  {
    label: label("DOM XSS", "DOM XSS", "DOM XSS", "DOM XSS"),
    toggles: { dbSave: false, serverRender: false, unsafeSink: true },
  },
  {
    label: label("안전한 출력", "Safe rendering", "安全な描画", "安全渲染"),
    toggles: { dbSave: true, serverRender: true, unsafeSink: false },
  },
];

export const RENDER_CONTEXT_LABELS: Record<
  RenderContext,
  Record<Locale, string>
> = {
  div: label("<div>", "<div>", "<div>", "<div>"),
  input: label("input 값", "input value", "input の値", "input 值"),
  textarea: label("textarea", "textarea", "textarea", "textarea"),
  script: label(
    "script 데이터",
    "script data",
    "script のデータ",
    "script 数据"
  ),
};

export const FILTER_LABELS: Record<FilterMode, Record<Locale, string>> = {
  none: label("없음", "None", "なし", "无"),
  escapeHtml: label(
    "HTML 이스케이프",
    "Escape HTML",
    "HTML エスケープ",
    "HTML 转义"
  ),
  stripScript: label(
    "script 제거 (취약)",
    "Strip script (weak)",
    "script を除去（脆弱）",
    "移除 script（薄弱）"
  ),
  stripParens: label(
    "괄호 제거 (취약)",
    "Strip parentheses (weak)",
    "括弧を除去（脆弱）",
    "移除括号（薄弱）"
  ),
};

export interface IStageSize {
  width: number;
  height: number;
}

/** 무대 크기를 재기 전에 쓰는 값 */
export const DEFAULT_STAGE: IStageSize = { width: 900, height: 620 };

const STAGE_PADDING = 16;
/** 창 사이에는 화살표와 이름이 들어간다. */
const STAGE_GAP = { x: 64, y: 44 };

export const WINDOW_CAPTIONS: Record<WindowId, Record<Locale, string>> = {
  attacker: label(
    "코드 편집기",
    "Code editor",
    "コードエディター",
    "代码编辑器"
  ),
  database: label("저장된 행", "Stored rows", "保存された行", "已存储的行"),
  server: label(
    "render(input)",
    "render(input)",
    "render(input)",
    "render(input)"
  ),
  client: label("화면 미리보기", "Page preview", "画面プレビュー", "页面预览"),
};

export const FLOW_LABELS: Record<TFlowStep, Record<Locale, string>> = {
  store: label("저장", "Store", "保存", "存储"),
  load: label("읽기", "Load", "読み込み", "读取"),
  request: label("요청", "Request", "リクエスト", "请求"),
  html: label("HTML", "HTML", "HTML", "HTML"),
  insert: label("삽입", "Insert", "挿入", "插入"),
};

/** 네 창을 무대 크기에 맞춰 2×2로 놓는다. */
export const initialWindows = (
  stage: IStageSize = DEFAULT_STAGE
): Record<WindowId, ISimWindow> => {
  const width = Math.max(
    MIN_WINDOW_WIDTH,
    Math.floor((stage.width - STAGE_PADDING * 2 - STAGE_GAP.x) / 2)
  );
  const height = Math.max(
    MIN_WINDOW_HEIGHT,
    Math.floor((stage.height - STAGE_PADDING * 2 - STAGE_GAP.y) / 2)
  );
  const place = (id: WindowId, column: number, row: number): ISimWindow => ({
    id,
    title: id,
    x: STAGE_PADDING + column * (width + STAGE_GAP.x),
    y: STAGE_PADDING + row * (height + STAGE_GAP.y),
    width,
    height,
    rank: `m:00000${row * 2 + column + 1}`,
  });

  return {
    attacker: place("attacker", 0, 0),
    database: place("database", 1, 0),
    server: place("server", 0, 1),
    client: place("client", 1, 1),
  };
};

export const toggleLabels: Array<[keyof IFlowToggles, Record<Locale, string>]> =
  [
    ["dbSave", label("DB 저장", "Save to DB", "DB に保存", "保存到数据库")],
    [
      "serverRender",
      label("서버 렌더링", "Server rendering", "サーバーで描画", "服务器渲染"),
    ],
    [
      "unsafeSink",
      label(
        "HTML로 출력 (취약)",
        "Output as HTML (weak)",
        "HTML として出力（脆弱）",
        "作为 HTML 输出（薄弱）"
      ),
    ],
  ];

export const windowOrder: WindowId[] = [
  "attacker",
  "database",
  "server",
  "client",
];
