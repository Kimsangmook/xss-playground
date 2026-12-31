import type { Locale } from "@/shared/config";
import type { IScenarioPageI18n } from "../model/types";

const payloads = [
  {
    label: "quoted string breakout",
    value: '";alert("xss-playground");//',
  },
  {
    label: "script close breakout",
    value: "</script><img src=x onerror=\"alert('xss-playground')\"><script>",
  },
];

const ko: IScenarioPageI18n = {
  title: "JavaScript 문자열 컨텍스트 탈출",
  summary:
    "script 블록 안의 문자열, JSON 초기 상태, 인라인 이벤트 코드에 들어간 입력이 따옴표나 script 종료 태그로 해당 컨텍스트를 탈출하는지 확인합니다.",
  checks: [
    "사용자 입력을 script 블록에 직접 넣지 않는지 확인",
    "JSON.stringify / 안전한 JSON 직렬화가 </script> 같은 종료 토큰까지 처리하는지 확인",
    "HTML 인코딩만으로 JavaScript 문자열 컨텍스트를 보호하려 하지 않는지 확인",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "문자열 따옴표 탈출",
      note: "값이 JavaScript 문자열 리터럴 안에 삽입되는 경우를 검증합니다.",
    },
    {
      ...payloads[1],
      label: "script 태그 닫기",
      note: "</script> 종료 토큰이 JSON/script 초기 상태를 깨는지 확인합니다.",
    },
  ],
  explanationHeading: "해설",
  explanation: [
    'XSS 방어는 HTML 컨텍스트만 고려해서는 부족합니다. 사용자 값이 <code>&lt;script&gt;window.__DATA__ = "..."&lt;/script&gt;</code> 같은 위치에 들어가면 JavaScript 문자열 규칙으로 인코딩되어야 합니다.',
    "<code>&lt;/script&gt;</code>는 JavaScript 문자열 안에 있어도 HTML 파서 입장에서는 script 종료 토큰이 될 수 있습니다. 초기 상태 주입에는 안전한 JSON 직렬화와 종료 토큰 이스케이프가 필요합니다.",
  ],
  defense: [
    "가장 안전한 구조는 사용자 입력을 script 블록에 직접 넣지 않고, 별도 JSON 응답으로 받아 오거나 DOM의 text/attribute API로 분리해 렌더링하는 것입니다.",
    "script 블록에 값을 넣어야 한다면 JSON으로 직렬화한 뒤 <code>&lt;</code>를 <code>\\u003c</code>로 바꾸세요. <code>&lt;/script&gt;</code>와 <code>&lt;!--</code>가 만들어지지 않습니다.",
  ],
};

const en: IScenarioPageI18n = {
  title: "JavaScript string context breakout",
  summary:
    "Check whether user input can break out of strings in script blocks, initial-state JSON, or inline event handlers.",
  checks: [
    "Verify that user input is not written directly into script blocks",
    "Verify that your JSON serialization also escapes the closing </script> tag",
    "Do not rely on HTML encoding to protect JavaScript string contexts",
  ],
  payloads: [
    {
      ...payloads[0],
      note: "For values that land inside a JavaScript string literal.",
    },
    {
      ...payloads[1],
      note: "Check whether a closing script tag breaks out of JSON or an initial-state script block.",
    },
  ],
  explanationHeading: "Explanation",
  explanation: [
    'XSS defense must account for the output context. A value placed inside <code>&lt;script&gt;window.__DATA__ = "..."&lt;/script&gt;</code> needs JavaScript-string encoding, not ordinary HTML escaping.',
    "<code>&lt;/script&gt;</code> can terminate the HTML script element even when it appears inside a JavaScript string. Initial-state JSON needs safe serialization with the closing tag escaped.",
  ],
  defense: [
    "Ideally, keep untrusted values out of script blocks entirely: fetch them as JSON, or render them through DOM text/attribute APIs.",
    "If a value must go into a script block, serialize it as JSON and then replace <code>&lt;</code> with <code>\\u003c</code>. That way <code>&lt;/script&gt;</code> and <code>&lt;!--</code> can never appear.",
  ],
};

const ja: IScenarioPageI18n = {
  title: "JavaScript 文字列からの脱出",
  summary:
    "script ブロック内の文字列、JSON の初期状態、インラインのイベントコードに入った入力が、引用符や script の終了タグでそのコンテキストを抜け出せるか確認します。",
  checks: [
    "ユーザー入力を script ブロックへ直接書き込んでいないか確認",
    "安全な JSON シリアライズが </script> のような終了タグまで処理するか確認",
    "JavaScript 文字列コンテキストを HTML エンコードだけで守っていないか確認",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "文字列の引用符を抜ける",
      note: "値が JavaScript の文字列リテラルに入る場合を検証します。",
    },
    {
      ...payloads[1],
      label: "script タグを閉じる",
      note: "</script> が JSON や script の初期状態を途中で終わらせないか確認します。",
    },
  ],
  explanationHeading: "解説",
  explanation: [
    'XSS 対策は、HTML コンテキストだけを考えても不十分です。値が <code>&lt;script&gt;window.__DATA__ = "..."&lt;/script&gt;</code> のような位置に入るなら、JavaScript 文字列の規則でエンコードする必要があります。',
    "<code>&lt;/script&gt;</code> は JavaScript の文字列内にあっても、HTML パーサーからは script の終わりに見えます。初期状態を埋め込むときは、安全な JSON シリアライズと終了タグのエスケープが必要です。",
  ],
  defense: [
    "ユーザー入力を script ブロックに直接入れず、JSON レスポンスとして受け取るか、DOM のテキスト・属性 API で表示するのが最も安全です。",
    "script ブロックに値を入れる必要があるなら、JSON にシリアライズしたうえで <code>&lt;</code> を <code>\\u003c</code> に置き換えてください。<code>&lt;/script&gt;</code> や <code>&lt;!--</code> が作られなくなります。",
  ],
};

const zh: IScenarioPageI18n = {
  title: "从 JavaScript 字符串中逃逸",
  summary:
    "检查进入 script 字符串、JSON 初始状态或内联事件代码的输入，能否用引号或 script 结束标签跳出当前上下文。",
  checks: [
    "确认用户输入不会直接写入 script 块",
    "确认安全 JSON 序列化会处理 </script> 结束标记",
    "不要只用 HTML 编码来保护 JavaScript 字符串上下文",
  ],
  payloads: [
    {
      ...payloads[0],
      label: "逃逸字符串引号",
      note: "用于测试值被插入 JavaScript 字符串字面量的情况。",
    },
    {
      ...payloads[1],
      label: "关闭 script 标签",
      note: "检查 </script> 是否会提前结束 JSON 或 script 初始状态。",
    },
  ],
  explanationHeading: "说明",
  explanation: [
    'XSS 防御不能只考虑 HTML 上下文。放入 <code>&lt;script&gt;window.__DATA__ = "..."&lt;/script&gt;</code> 这类位置的值，需要按 JavaScript 字符串规则编码。',
    "<code>&lt;/script&gt;</code> 即使位于 JavaScript 字符串中，HTML 解析器也会把它当作 script 的结尾。注入初始状态时，需要安全的 JSON 序列化并转义结束标签。",
  ],
  defense: [
    "最好不要把用户输入直接放进 script 块，而是通过 JSON 响应获取，或用 DOM 的文本和属性 API 显示。",
    "如果必须把值放进 script 块，先序列化为 JSON，再把 <code>&lt;</code> 替换为 <code>\\u003c</code>，这样就不会出现 <code>&lt;/script&gt;</code> 和 <code>&lt;!--</code>。",
  ],
};

export const I18N: Record<Locale, IScenarioPageI18n> = { ko, en, ja, zh };
