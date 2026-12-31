import type { Locale } from "@/shared/config";

export interface ITestGuide {
  /** 코드가 실행됐을 때 보이는 일 */
  expected: string;
  /** 막혔을 때의 모습과 확인할 곳 */
  blocked: string;
}

/** 시나리오마다 테스트 코드의 예상 결과를 같은 형식으로 적는다. */
export const TEST_GUIDE: Record<string, Record<Locale, ITestGuide>> = {
  "script-tag-injection": {
    ko: {
      expected: "입력이 HTML로 파싱되면 script가 실행되어 페이지가 이동합니다.",
      blocked:
        "태그가 텍스트로 그대로 보이면 이스케이프된 것입니다. 태그는 있는데 실행되지 않으면 콘솔에서 CSP 오류를 확인하세요. innerHTML로 삽입한 script는 원래 실행되지 않습니다.",
    },
    en: {
      expected:
        "If the input is parsed as part of the HTML document, the script runs and the page navigates.",
      blocked:
        "If the tag shows up as plain text, it was escaped. If the tag is in the DOM but nothing runs, look for a CSP error in the console. Scripts inserted with innerHTML never run.",
    },
    ja: {
      expected:
        "入力が HTML としてパースされると、スクリプトが実行されてページが遷移します。",
      blocked:
        "タグがそのまま文字列として表示されていれば、エスケープされています。タグが DOM にあるのに動かない場合は、コンソールで CSP のエラーを確認してください。innerHTML で挿入したスクリプトはそもそも実行されません。",
    },
    zh: {
      expected: "如果输入被当作 HTML 文档解析，脚本会运行并跳转页面。",
      blocked:
        "如果标签原样显示为文本，说明已被转义。如果标签在 DOM 中却没有运行，请在控制台查看 CSP 错误。通过 innerHTML 插入的脚本本来就不会运行。",
    },
  },
  "event-handler-attribute": {
    ko: {
      expected: "이미지를 불러오지 못한 순간 onerror가 실행되어 이동합니다.",
      blocked:
        "개발자 도구에서 img 태그에 onerror가 남아 있는지 보세요. 속성이 없으면 필터가 지운 것이고, 남아 있으면 CSP가 차단한 것입니다.",
    },
    en: {
      expected:
        "The image fails to load, onerror runs, and the page navigates.",
      blocked:
        "Inspect the img element. If onerror is gone, your sanitizer removed it. If it is still there, CSP blocked it.",
    },
    ja: {
      expected:
        "画像の読み込みに失敗した時点で onerror が実行され、遷移します。",
      blocked:
        "開発者ツールで img に onerror が残っているか確認してください。なければサニタイザーが削除し、残っていれば CSP がブロックしています。",
    },
    zh: {
      expected: "图片加载失败时会触发 onerror，页面随即跳转。",
      blocked:
        "在开发者工具中查看 img 是否还有 onerror。没有，说明被过滤器删掉了；还在，说明是 CSP 拦截的。",
    },
  },
  "javascript-url": {
    ko: {
      expected: "링크를 클릭하면 javascript: URL이 실행되어 이동합니다.",
      blocked:
        "링크의 href가 비었거나 바뀌었는지 보세요. javascript:가 그대로 남아 있다면 콘솔에서 CSP 오류를 확인하세요.",
    },
    en: {
      expected:
        "Clicking the link runs the javascript: URL and the page navigates.",
      blocked:
        "Check whether the href was emptied or rewritten. If javascript: is still there, look for a CSP error in the console.",
    },
    ja: {
      expected:
        "リンクをクリックすると javascript: URL が実行され、遷移します。",
      blocked:
        "href が空になったか書き換えられたかを確認してください。javascript: が残っている場合は、コンソールで CSP のエラーを確認します。",
    },
    zh: {
      expected: "点击链接后会执行 javascript: URL 并跳转。",
      blocked:
        "检查 href 是否被清空或改写。如果仍是 javascript:，请在控制台查看 CSP 错误。",
    },
  },
  "svg-onload": {
    ko: {
      expected: "SVG가 DOM에 삽입되는 순간 onload가 실행되어 이동합니다.",
      blocked:
        "svg 태그가 통째로 빠졌는지, onload만 빠졌는지 보세요. svg를 허용해야 한다면 이벤트 속성은 반드시 지워야 합니다.",
    },
    en: {
      expected:
        "onload runs as soon as the SVG is inserted, and the page navigates.",
      blocked:
        "Check whether the whole svg element or only onload was removed. If you must allow svg, always strip its event attributes.",
    },
    ja: {
      expected: "SVG が挿入された時点で onload が実行され、遷移します。",
      blocked:
        "svg 要素ごと消えたのか、onload だけが消えたのかを確認してください。svg を許可する場合も、イベント属性は必ず削除します。",
    },
    zh: {
      expected: "SVG 插入页面时会触发 onload 并跳转。",
      blocked:
        "检查是整个 svg 被删除，还是只删除了 onload。如果必须允许 svg，也一定要去掉事件属性。",
    },
  },
  "dom-innerhtml-sink": {
    ko: {
      expected:
        "값이 innerHTML로 들어가면 이미지 오류 이벤트가 실행되어 이동합니다.",
      blocked:
        "코드가 텍스트로 보이면 textContent처럼 안전한 API로 넣은 것입니다. URL 해시, 쿼리 스트링, 메시지로 들어오는 값도 같은 방법으로 테스트하세요.",
    },
    en: {
      expected:
        "If the value reaches innerHTML, the image error event runs and the page navigates.",
      blocked:
        "If the code appears as text, a safe API such as textContent was used. Test the same value through the URL hash, query string, and postMessage.",
    },
    ja: {
      expected:
        "値が innerHTML に渡ると、画像のエラーイベントが実行されて遷移します。",
      blocked:
        "コードが文字列として表示されていれば、textContent などの安全な API で挿入されています。URL のハッシュ、クエリ文字列、メッセージ経由の値も同じようにテストしてください。",
    },
    zh: {
      expected: "如果值进入 innerHTML，图片错误事件会触发并跳转。",
      blocked:
        "如果代码显示为文本，说明使用了 textContent 等安全 API。URL hash、查询参数和 postMessage 传入的值也要用同样的方法测试。",
    },
  },
  "js-context-breakout": {
    ko: {
      expected:
        "문자열이나 script 블록이 닫히면서 뒤따르는 코드가 실행되어 이동합니다. 입력이 script 안의 문자열에 들어갈 때만 동작합니다.",
      blocked:
        '페이지 소스에서 큰따옴표가 \\"나 \\u0022로, <가 \\u003c로 이스케이프됐는지 둘 다 확인하세요. 따옴표만 이스케이프하면 입력이 script 블록을 닫을 수 있습니다.',
    },
    en: {
      expected:
        "The string or the script block closes, the code after it runs, and the page navigates. It only works when the input lands inside a string in a script block.",
      blocked:
        'View the page source and check both that the quote became \\" or \\u0022 and that < became \\u003c. Escaping only the quote still lets input close the script block.',
    },
    ja: {
      expected:
        "文字列または script ブロックが閉じ、続くコードが実行されて遷移します。script 内の文字列に入る場合だけ動作します。",
      blocked:
        'ページのソースで引用符が \\" や \\u0022 に、< が \\u003c に変わっているか、両方を確認してください。引用符だけをエスケープしても、script ブロックは閉じられてしまいます。',
    },
    zh: {
      expected:
        "字符串或 script 块被提前闭合，后面的代码运行并跳转。仅在 script 内的字符串位置有效。",
      blocked:
        '查看页面源代码，确认引号变成了 \\" 或 \\u0022，并且 < 变成了 \\u003c。只转义引号时，输入仍能闭合 script 块。',
    },
  },
  "css-context-injection": {
    ko: {
      expected:
        "style 태그가 먼저 닫히고 뒤에 온 이미지 태그가 실행되어 이동합니다.",
      blocked:
        "style 태그 안에 </style>이 그대로 들어갔는지 보세요. 색상이나 크기처럼 미리 정한 값만 허용하는 편이 안전합니다.",
    },
    en: {
      expected:
        "The style element closes early, the image tag after it runs, and the page navigates.",
      blocked:
        "Check whether </style> reached the style element unchanged. Allowing only known values, such as colors and sizes, is safer.",
    },
    ja: {
      expected: "style 要素が先に閉じ、後ろの画像タグが実行されて遷移します。",
      blocked:
        "style 要素に </style> がそのまま入ったか確認してください。色やサイズなど、決まった値だけを許可するのが安全です。",
    },
    zh: {
      expected: "style 标签被提前关闭，后面的图片标签运行并跳转。",
      blocked:
        "检查 </style> 是否原样进入了 style 标签。只允许颜色、尺寸等已知值更安全。",
    },
  },
  "encoded-protocol-bypass": {
    ko: {
      expected:
        "브라우저가 &#x61;를 a로 디코딩하므로, 링크를 클릭하면 실행되어 이동합니다.",
      blocked:
        "href를 확인하세요. 문자열만 비교하는 필터는 이 코드를 놓칩니다. URL을 파싱한 뒤 프로토콜을 http, https 같은 허용 목록과 비교해야 합니다.",
    },
    en: {
      expected:
        "The browser decodes &#x61; to a, so clicking the link runs the code and navigates.",
      blocked:
        "Check the href. A filter that only does string matching misses this one. Parse the URL first, then check its protocol against an allowlist such as http and https.",
    },
    ja: {
      expected:
        "ブラウザが &#x61; を a にデコードするため、リンクをクリックすると実行されて遷移します。",
      blocked:
        "href を確認してください。文字列比較だけのフィルターはこのコードを見逃します。URL をパースしてから、プロトコルを http や https などの許可リストと照合します。",
    },
    zh: {
      expected: "浏览器会把 &#x61; 解码为 a，因此点击链接后代码会运行并跳转。",
      blocked:
        "请检查 href。只做字符串匹配的过滤器会漏掉这段代码。应先解析 URL，再用 http、https 等协议白名单校验。",
    },
  },
  "data-url-wrapper": {
    ko: {
      expected:
        "iframe 안에 버튼이 보이고, 클릭하면 페이지 전체가 이동합니다. data: 문서는 바깥 페이지의 URL을 읽지 못하므로 실행 위치는 알 수 없습니다.",
      blocked:
        "iframe이 비어 있으면 필터나 CSP frame-src가 data: URL을 차단한 것입니다. 버튼을 클릭해도 그대로면 sandbox가 이동을 막은 것입니다.",
    },
    en: {
      expected:
        "A button appears in the iframe; clicking it navigates the whole page. A data: document can’t read the outer page’s URL, so it can’t report where it ran.",
      blocked:
        "An empty iframe means a sanitizer or CSP frame-src blocked the data: URL. If the button does nothing, sandbox blocked the navigation.",
    },
    ja: {
      expected:
        "iframe にボタンが表示され、クリックするとページ全体が遷移します。data: 文書は外側のページの URL を読めないため、実行箇所は分かりません。",
      blocked:
        "iframe が空なら、サニタイザーか CSP の frame-src が data: をブロックしています。ボタンをクリックしても変わらなければ、sandbox が遷移をブロックしています。",
    },
    zh: {
      expected:
        "iframe 中会出现按钮，点击后整个页面跳转。data: 文档读不到外层页面的 URL，因此无法得知运行位置。",
      blocked:
        "iframe 为空说明过滤器或 CSP frame-src 拦截了 data:。如果点击按钮没有反应，则是 sandbox 阻止了跳转。",
    },
  },
  "markdown-link-xss": {
    ko: {
      expected:
        "Markdown이 링크로 바뀌고, 그 링크를 클릭하면 실행되어 이동합니다.",
      blocked:
        "만들어진 a 태그의 href를 보세요. 비어 있거나 링크가 텍스트로 남아 있으면 렌더러가 차단한 것입니다.",
    },
    en: {
      expected:
        "Markdown turns into a link; clicking it runs the code and navigates.",
      blocked:
        "Inspect the href of the generated link. If it is empty, or the link stays as text, your renderer blocked it.",
    },
    ja: {
      expected:
        "Markdown がリンクに変換され、クリックするとコードが実行されて遷移します。",
      blocked:
        "生成された a 要素の href を確認してください。空になっているか、リンクが文字列のままなら、レンダラーがブロックしています。",
    },
    zh: {
      expected: "Markdown 会变成链接，点击后代码运行并跳转。",
      blocked:
        "检查生成的 a 标签的 href。如果为空，或链接仍是纯文本，说明渲染器已拦截。",
    },
  },
  "file-upload-preview-xss": {
    ko: {
      expected:
        "파일을 업로드한 뒤 원본 URL을 새 탭에서 열면 실행되어 이동합니다.",
      blocked:
        "img 태그로만 표시하면 SVG 안의 코드는 실행되지 않습니다. 원본 URL을 직접 열었을 때 다운로드로 처리되는지, CSP가 차단하는지도 확인하세요.",
    },
    en: {
      expected:
        "Upload the file, then open its original URL in a new tab. The code runs and the page navigates.",
      blocked:
        "Code in an SVG does not run when it is shown with img. Also open the original URL directly and check that it’s served as a download or blocked by CSP.",
    },
    ja: {
      expected:
        "ファイルをアップロードし、元の URL を新しいタブで開くと実行されて遷移します。",
      blocked:
        "img で表示するだけなら SVG 内のコードは実行されません。元の URL を直接開いたときにダウンロード扱いになるか、CSP がブロックするかも確認してください。",
    },
    zh: {
      expected: "上传文件后，在新标签页打开其原始 URL，代码会运行并跳转。",
      blocked:
        "仅用 img 显示时，SVG 中的代码不会运行。还要直接打开原始 URL，确认它会触发下载或被 CSP 拦截。",
    },
  },
  "profile-rendering-xss": {
    ko: {
      expected:
        "속성값이 닫히고 onfocus가 추가됩니다. 입력란에 포커스가 가면 실행되어 이동합니다.",
      blocked:
        "개발자 도구에서 input에 onfocus가 생겼는지 보세요. 큰따옴표가 &quot;로 바뀌었으면 안전합니다. 포커스가 자동으로 가지 않으면 입력란을 클릭해 보세요.",
    },
    en: {
      expected:
        "The attribute value closes and onfocus is added. When the field gets focus, the code runs and the page navigates.",
      blocked:
        "Inspect the input for an onfocus attribute. If the quote became &quot;, it is safe. If the field is not focused automatically, click it.",
    },
    ja: {
      expected:
        "属性値が閉じ、onfocus が追加されます。入力欄にフォーカスが当たると実行され、遷移します。",
      blocked:
        "開発者ツールで input に onfocus が付いたか確認してください。引用符が &quot; に変わっていれば安全です。自動でフォーカスされない場合は、入力欄をクリックしてください。",
    },
    zh: {
      expected:
        "属性值被提前闭合并加入 onfocus。输入框获得焦点时会运行并跳转。",
      blocked:
        "检查 input 是否多了 onfocus。如果引号变成了 &quot;，就是安全的。若没有自动获得焦点，请点击输入框。",
    },
  },
  "blind-xss-workflow": {
    ko: {
      expected:
        "나중에 관리자 화면이나 로그 화면에서 열렸을 때, 그 화면 맨 위에 확인 링크가 나타납니다. 다른 사람의 작업을 방해하지 않도록 자동으로 이동하지는 않습니다.",
      blocked:
        "이 입력값을 표시하는 내부 화면을 모두 열어, 코드가 텍스트로만 보이는지 확인하세요.",
    },
    en: {
      expected:
        "When an admin or log view renders it later, a verification link appears at the top of that view. It never navigates on its own, so it doesn’t interrupt anyone’s work.",
      blocked:
        "Open every internal view that renders this input and confirm that the code shows up only as text.",
    },
    ja: {
      expected:
        "後で管理画面やログ画面に表示されると、その画面の先頭に確認用リンクが現れます。ほかの人の作業を妨げないよう、自動では遷移しません。",
      blocked:
        "この入力を表示する社内向け画面をすべて開き、コードが文字列としてのみ表示されることを確認してください。",
    },
    zh: {
      expected:
        "之后在管理后台或日志页面显示时，页面顶部会出现验证链接。为避免打扰他人，它不会自动跳转。",
      blocked: "打开所有显示该输入的内部页面，确认代码只显示为文本。",
    },
  },
  "top-redirect": {
    ko: {
      expected: "iframe 안의 코드가 바깥 페이지 전체를 이동시킵니다.",
      blocked:
        "iframe에 sandbox가 붙었는지, srcdoc이 지워졌는지 보세요. sandbox에 allow-top-navigation이 없으면 이동이 차단되고 콘솔에 사유가 출력됩니다.",
    },
    en: {
      expected: "Code inside the iframe navigates the entire outer page.",
      blocked:
        "Check whether the iframe has sandbox or lost its srcdoc. Without allow-top-navigation, sandbox blocks the navigation and the console explains why.",
    },
    ja: {
      expected: "iframe 内のコードが外側のページ全体を遷移させます。",
      blocked:
        "iframe に sandbox が付いたか、srcdoc が削除されたかを確認してください。allow-top-navigation がなければ遷移はブロックされ、理由がコンソールに出力されます。",
    },
    zh: {
      expected: "iframe 内的代码会让整个外层页面跳转。",
      blocked:
        "检查 iframe 是否带有 sandbox，或 srcdoc 是否被删除。没有 allow-top-navigation 时跳转会被阻止，控制台会显示原因。",
    },
  },
  "popup-spam": {
    ko: {
      expected:
        "버튼을 클릭하면 새 창이 열리고 그 창에 확인 페이지가 나옵니다.",
      blocked:
        "onclick이 지워졌는지, 브라우저가 팝업을 차단했는지 주소창 오른쪽에서 확인하세요. iframe 안이라면 sandbox의 allow-popups가 필요합니다.",
    },
    en: {
      expected:
        "Clicking the button opens a new window that shows the confirmation page.",
      blocked:
        "Check whether onclick was removed or the browser blocked the pop-up. Inside an iframe, sandbox needs allow-popups.",
    },
    ja: {
      expected:
        "ボタンをクリックすると新しいウィンドウが開き、確認ページが表示されます。",
      blocked:
        "onclick が削除されたか、ブラウザがポップアップをブロックしたかを確認してください。iframe 内では sandbox の allow-popups が必要です。",
    },
    zh: {
      expected: "点击按钮会打开新窗口并显示确认页面。",
      blocked:
        "检查 onclick 是否被删除，或浏览器是否拦截了弹窗。在 iframe 中，sandbox 需要 allow-popups。",
    },
  },
  "delayed-attack": {
    ko: {
      expected: "5초 동안 아무 일도 없다가 이동합니다.",
      blocked:
        "5초 넘게 기다려도 그대로면 script가 차단된 것입니다. 바로 반응이 없다고 해서 안전하다고 판단하지 마세요.",
    },
    en: {
      expected: "Nothing happens for 5 seconds, then the page navigates.",
      blocked:
        "If nothing has changed well after 5 seconds, the script was blocked. No immediate reaction doesn’t mean you’re safe.",
    },
    ja: {
      expected: "5 秒間は何も起きず、その後に遷移します。",
      blocked:
        "5 秒を過ぎても変化がなければ、スクリプトはブロックされています。すぐに反応がないからといって、安全だと判断しないでください。",
    },
    zh: {
      expected: "前 5 秒没有任何变化，之后页面跳转。",
      blocked: "超过 5 秒仍无变化，说明脚本被拦截。没有立刻触发不代表安全。",
    },
  },
  "chained-attack": {
    ko: {
      expected:
        "가짜 화면이 페이지를 덮고, Continue를 클릭하면 이동합니다. 입력란은 없으며 예시 이메일만 보여 줍니다.",
      blocked:
        "화면은 덮이는데 이동하지 않으면 style은 통과하고 onclick만 차단된 것입니다. position: fixed도 차단해야 합니다.",
    },
    en: {
      expected:
        "A fake overlay covers the page, and Continue navigates away. It has no input fields and shows only a sample email.",
      blocked:
        "If the page is covered but does not navigate, style got through and only onclick was blocked. Block position: fixed as well.",
    },
    ja: {
      expected:
        "偽の画面がページを覆い、Continue をクリックすると遷移します。入力欄はなく、サンプルのメールアドレスだけを表示します。",
      blocked:
        "覆われるのに遷移しない場合は、style が通り、onclick だけがブロックされています。position: fixed も禁止してください。",
    },
    zh: {
      expected:
        "伪造的界面会盖住页面，点击 Continue 后跳转。它没有输入框，只显示示例邮箱。",
      blocked:
        "如果页面被覆盖但没有跳转，说明 style 通过了，只有 onclick 被拦截。也应禁止 position: fixed。",
    },
  },
  "fullscreen-overlay": {
    ko: {
      expected: "흰 화면이 페이지 전체를 덮고, Continue를 클릭하면 이동합니다.",
      blocked:
        "덮이지 않으면 style 속성이나 position: fixed가 차단된 것입니다. 덮인 상태는 새로고침하면 사라집니다.",
    },
    en: {
      expected:
        "A white overlay covers the whole page, and Continue navigates away.",
      blocked:
        "If nothing is covered, the style attribute or position: fixed was blocked. Reload to remove the overlay.",
    },
    ja: {
      expected:
        "白い画面がページ全体を覆い、Continue をクリックすると遷移します。",
      blocked:
        "覆われない場合は、style 属性か position: fixed がブロックされています。オーバーレイは再読み込みで消えます。",
    },
    zh: {
      expected: "白色界面会覆盖整个页面，点击 Continue 后跳转。",
      blocked:
        "没有被覆盖说明 style 属性或 position: fixed 被拦截。刷新页面即可移除覆盖层。",
    },
  },
  "phishing-form": {
    ko: {
      expected:
        "가짜 로그인 폼이 보이고 Sign in을 클릭하면 이동합니다. 예시 이메일은 수정할 수 없고 전송되지도 않습니다.",
      blocked:
        "form 태그가 지워졌는지 보세요. 폼은 보이는데 제출이 안 되면 CSP form-action이나 sandbox가 차단한 것입니다.",
    },
    en: {
      expected:
        "A fake sign-in form appears, and Sign in navigates away. The sample email is read-only and is never sent.",
      blocked:
        "Check whether the form element was removed. If it appears but does not submit, CSP form-action or sandbox blocked it.",
    },
    ja: {
      expected:
        "偽のログインフォームが表示され、Sign in をクリックすると遷移します。サンプルのメールアドレスは変更できず、送信もされません。",
      blocked:
        "form 要素が削除されたか確認してください。表示されるのに送信できなければ、CSP の form-action か sandbox がブロックしています。",
    },
    zh: {
      expected:
        "会显示伪造登录表单，点击 Sign in 后跳转。示例邮箱不可修改，也不会被发送。",
      blocked:
        "检查 form 标签是否被删除。如果显示表单但无法提交，则是 CSP form-action 或 sandbox 拦截了它。",
    },
  },
  "form-auto-submit": {
    ko: {
      expected:
        "클릭하지 않아도 숨겨진 폼이 제출되어 이동합니다. 시나리오 이름만 전송됩니다.",
      blocked:
        "CSP form-action이나 script 차단을 콘솔에서 확인하세요. 운영 서비스에서는 CSRF 토큰과 SameSite 쿠키도 필요합니다.",
    },
    en: {
      expected:
        "A hidden form submits without a click and the page navigates. Only the scenario name is sent.",
      blocked:
        "Check the console for a CSP form-action or script error. Production apps also need CSRF tokens and SameSite cookies.",
    },
    ja: {
      expected:
        "何もクリックしなくても隠しフォームが送信され、遷移します。送信されるのはシナリオ名だけです。",
      blocked:
        "コンソールで CSP の form-action やスクリプトのエラーを確認してください。本番サービスでは CSRF トークンと SameSite Cookie も必要です。",
    },
    zh: {
      expected: "无需点击，隐藏表单就会提交并跳转。只发送场景名称。",
      blocked:
        "在控制台查看 CSP form-action 或脚本错误。线上服务还需要 CSRF token 和 SameSite Cookie。",
    },
  },
  "post-message": {
    ko: {
      expected:
        "격리된 iframe이 보낸 메시지가 페이지에 도착하면 확인 링크가 나타납니다. 메시지가 도착하는 것 자체는 정상이며, 수신 측 코드가 발신 origin을 검증하는지가 중요합니다.",
      blocked:
        "링크가 없으면 script나 iframe이 차단된 것입니다. 링크가 있다면 내 message 리스너가 event.origin을 검증하고 이 메시지를 무시했는지 확인하세요.",
    },
    en: {
      expected:
        "A verification link appears when a message from an isolated iframe reaches the page. Delivery itself is expected; what matters is whether your handler validates the sender’s origin.",
      blocked:
        "No link means the script or iframe was blocked. If the link appears, confirm that your message listener checked event.origin and ignored this message.",
    },
    ja: {
      expected:
        "隔離した iframe からのメッセージがページに届くと、確認用リンクが現れます。届くこと自体は正常で、受信側が送信元のオリジンを検証しているかどうかが重要です。",
      blocked:
        "リンクがなければスクリプトか iframe がブロックされています。リンクがあれば、自分の message リスナーが event.origin を検証し、このメッセージを無視したか確認してください。",
    },
    zh: {
      expected:
        "隔离 iframe 发出的消息到达页面后，会出现验证链接。消息能到达是正常的，关键在于接收方代码是否校验了发送方的源。",
      blocked:
        "没有链接说明脚本或 iframe 被拦截。如果有链接，请确认你的 message 监听器校验了 event.origin 并忽略了这条消息。",
    },
  },
  "parent-message-listener-probe": {
    ko: {
      expected:
        "흔히 쓰는 형식의 메시지 4개를 보낸 뒤, 1초 안에 응답이 오면 '동작함', 없으면 '차단됨'으로 링크에 기록합니다.",
      blocked:
        "'차단됨'이면 응답하는 리스너가 없는 것입니다. 응답이 없더라도 테마나 화면이 바뀌지 않았는지 함께 확인하세요.",
    },
    en: {
      expected:
        "It sends four commonly used message formats. The link says “worked” if a reply arrives within one second, and “blocked” if not.",
      blocked:
        "“Blocked” means no listener replied. Even without a reply, check that the theme or UI didn’t change.",
    },
    ja: {
      expected:
        "よくある形式のメッセージを 4 つ送り、1 秒以内に応答があれば「動作した」、なければ「ブロックされた」とリンクに記録します。",
      blocked:
        "「ブロックされた」なら応答するリスナーはありません。応答がなくても、テーマや画面が変わっていないかあわせて確認してください。",
    },
    zh: {
      expected:
        "发送四种常见格式的消息。一秒内收到回复则链接标记为“已生效”，否则为“已拦截”。",
      blocked:
        "“已拦截”表示没有监听器回复。即使没有回复，也要确认主题或界面没有变化。",
    },
  },
  "auto-download": {
    ko: {
      expected:
        "작은 텍스트 파일 xss-playground-test.txt가 다운로드되고 확인 링크가 나타납니다.",
      blocked:
        "링크만 있고 파일이 없으면 브라우저가 다운로드를 차단한 것입니다. iframe 안이라면 sandbox의 allow-downloads를 확인하세요.",
    },
    en: {
      expected:
        "A small text file, xss-playground-test.txt, downloads and a verification link appears.",
      blocked:
        "A link without a file means the browser blocked the download. Inside an iframe, check allow-downloads in sandbox.",
    },
    ja: {
      expected:
        "小さなテキストファイル xss-playground-test.txt がダウンロードされ、確認用リンクが現れます。",
      blocked:
        "リンクだけでファイルがなければ、ブラウザがダウンロードをブロックしています。iframe 内では sandbox の allow-downloads を確認してください。",
    },
    zh: {
      expected: "会下载小文本文件 xss-playground-test.txt，并出现验证链接。",
      blocked:
        "只有链接而没有文件，说明浏览器拦截了下载。在 iframe 中请检查 sandbox 的 allow-downloads。",
    },
  },
  "autoplay-media": {
    ko: {
      expected:
        "소리 없는 오디오를 자동 재생해 보고 결과를 확인 링크에 기록합니다.",
      blocked:
        "'차단됨'이면 브라우저의 자동 재생 정책이나 CSP media-src가 차단한 것입니다. 페이지를 한 번 클릭한 뒤에는 결과가 달라질 수 있습니다.",
    },
    en: {
      expected:
        "It tries to autoplay silent audio and puts the result in the verification link.",
      blocked:
        "“Blocked” means the browser’s autoplay policy or CSP media-src stopped it. The result can change after you interact with the page.",
    },
    ja: {
      expected:
        "無音のオーディオを自動再生し、結果を確認用リンクに記録します。",
      blocked:
        "「ブロックされた」なら、ブラウザの自動再生ポリシーか CSP の media-src がブロックしています。ページを一度操作すると結果が変わることがあります。",
    },
    zh: {
      expected: "尝试自动播放静音音频，并把结果写入验证链接。",
      blocked:
        "“已拦截”表示浏览器的自动播放策略或 CSP media-src 阻止了它。与页面交互后结果可能不同。",
    },
  },
  "notification-permission": {
    ko: {
      expected:
        "버튼을 클릭하면 브라우저가 알림 권한을 요청하고, 선택한 결과가 확인 링크에 기록됩니다.",
      blocked:
        "권한 요청 창이 뜨지 않으면 이미 거부했거나 iframe에 권한이 없는 것입니다. 테스트가 끝나면 사이트 설정에서 알림 권한을 되돌리세요.",
    },
    en: {
      expected:
        "Clicking the button makes the browser ask for notification permission, and your choice goes into the verification link.",
      blocked:
        "No prompt means permission was already denied or the iframe lacks it. Reset the notification permission in site settings when you finish.",
    },
    ja: {
      expected:
        "ボタンをクリックするとブラウザが通知の許可を求め、選択した結果が確認用リンクに記録されます。",
      blocked:
        "許可ダイアログが表示されなければ、すでに拒否済みか、iframe に権限がありません。テストが終わったら、サイトの設定で通知の許可を元に戻してください。",
    },
    zh: {
      expected: "点击按钮后浏览器会请求通知权限，你的选择会写入验证链接。",
      blocked:
        "没有出现提示，说明之前已拒绝或 iframe 没有权限。测试结束后请在网站设置中恢复通知权限。",
    },
  },
  "clipboard-hijack": {
    ko: {
      expected:
        "문장을 선택해 복사하면 클립보드에 다른 텍스트가 들어가고 확인 링크가 나타납니다. 원래 클립보드 내용은 읽지 않습니다.",
      blocked:
        "다른 곳에 붙여 넣어 원래 문장이 나오면 차단된 것입니다. script가 제거됐는지 확인하세요.",
    },
    en: {
      expected:
        "Select and copy the sentence. Different text lands on the clipboard and a verification link appears. Existing clipboard contents are never read.",
      blocked:
        "Paste somewhere else. If you get the original sentence, it was blocked. Check whether the script was removed.",
    },
    ja: {
      expected:
        "文を選択してコピーすると、クリップボードに別の文が入り、確認用リンクが現れます。元のクリップボードの内容は読みません。",
      blocked:
        "別の場所に貼り付けて元の文が出れば、ブロックされています。スクリプトが削除されたか確認してください。",
    },
    zh: {
      expected:
        "选中并复制这句话，剪贴板里会变成别的文本，并出现验证链接。不会读取原有剪贴板内容。",
      blocked: "粘贴到别处，如果还是原句，说明已拦截。请检查脚本是否被删除。",
    },
  },
  "history-pollution": {
    ko: {
      expected:
        "히스토리 항목이 3개 추가되고 확인 링크가 나타납니다. 뒤로 가기를 눌러도 같은 페이지에 머뭅니다.",
      blocked:
        "링크가 없으면 script가 차단된 것입니다. 테스트한 탭을 닫으면 추가된 항목도 사라집니다.",
    },
    en: {
      expected:
        "Three history entries are added and a verification link appears. The Back button keeps you on the same page.",
      blocked:
        "No link means the script was blocked. Close the test tab to discard the extra entries.",
    },
    ja: {
      expected:
        "履歴が 3 件増え、確認用リンクが現れます。戻るボタンを押しても同じページにとどまります。",
      blocked:
        "リンクがなければスクリプトがブロックされています。テストしたタブを閉じれば、追加された履歴も消えます。",
    },
    zh: {
      expected: "会新增 3 条历史记录并出现验证链接。点击后退仍停留在同一页面。",
      blocked: "没有链接说明脚本被拦截。关闭测试标签页即可清除这些记录。",
    },
  },
  "sop-probe": {
    ko: {
      expected:
        "격리된 iframe이 바깥 문서에 접근을 시도하고 결과를 남깁니다. '차단됨'이 정상입니다. 문서 내용은 읽지 않습니다.",
      blocked:
        "'차단됨'이면 동일 출처 정책(SOP)이 제대로 동작하는 것입니다. 이 코드는 격리된 iframe을 직접 만들어 정책을 보여 주므로 결과가 프로젝트 설정에 따라 바뀌지 않습니다. 실제로 쓰는 iframe에 allow-same-origin이 붙었는지는 따로 확인하세요.",
    },
    en: {
      expected:
        "An isolated iframe tries to reach the outer document and leaves the result. “Blocked” is the correct outcome. It does not read any content.",
      blocked:
        "“Blocked” means the same-origin policy is working. This code creates its own isolated iframe to show the policy, so your project’s settings do not change the result. Check separately whether the iframes you use have allow-same-origin.",
    },
    ja: {
      expected:
        "隔離した iframe が外側の文書へのアクセスを試し、結果を残します。「ブロックされた」が正常です。内容は読みません。",
      blocked:
        "「ブロックされた」なら同一オリジンポリシーが機能しています。このコードは隔離した iframe を自分で作ってポリシーを示すため、結果はプロジェクトの設定では変わりません。実際に使う iframe に allow-same-origin が付いていないかは別に確認してください。",
    },
    zh: {
      expected:
        "隔离的 iframe 会尝试访问外层文档并留下结果。“已拦截”才是正常结果。不会读取内容。",
      blocked:
        "“已拦截”说明同源策略正常工作。此代码会自行创建隔离的 iframe 来演示该策略，因此结果不受项目设置影响。请另行检查实际使用的 iframe 是否带有 allow-same-origin。",
    },
  },
  "beacon-exfil": {
    ko: {
      expected:
        "존재하지 않는 .invalid 도메인으로 요청을 시도하고, CSP가 차단했는지를 확인 링크에 기록합니다. 실제로 전송되는 데이터는 없습니다.",
      blocked:
        "'차단됨'이면 CSP connect-src가 차단한 것입니다. '동작함'이면 임의의 서버로 데이터를 보낼 수 있는 상태입니다.",
    },
    en: {
      expected:
        "It attempts a request to a nonexistent .invalid host and records whether CSP blocked it. No data leaves your page.",
      blocked:
        "“Blocked” means CSP connect-src blocked it. “Worked” means this page can send data to any host.",
    },
    ja: {
      expected:
        "存在しない .invalid ドメインへのリクエストを試み、CSP がブロックしたかどうかを記録します。実際に送られるデータはありません。",
      blocked:
        "「ブロックされた」なら CSP の connect-src がブロックしています。「動作した」なら、任意のサーバーにデータを送信できる状態です。",
    },
    zh: {
      expected:
        "尝试请求不存在的 .invalid 域名，并记录 CSP 是否拦截。不会真正发送任何数据。",
      blocked:
        "“已拦截”表示 CSP connect-src 生效。“已生效”表示该页面可以向任意服务器发送数据。",
    },
  },
  "csrf-image": {
    ko: {
      expected:
        "존재하지 않는 .invalid 도메인의 이미지를 요청해 보고, CSP가 차단했는지를 확인 링크에 기록합니다.",
      blocked:
        "'차단됨'이면 CSP img-src가 차단한 것입니다. '동작함'이면 외부 이미지 요청이 허용된 것이니, 상태를 변경하는 API가 GET으로 열려 있지 않은지도 확인하세요.",
    },
    en: {
      expected:
        "It requests an image from a nonexistent .invalid host and records whether CSP blocked it.",
      blocked:
        "“Blocked” means CSP img-src blocked it. “Worked” means external images are allowed, so also check that no state-changing endpoint accepts GET.",
    },
    ja: {
      expected:
        "存在しない .invalid ドメインの画像を読み込み、CSP がブロックしたかどうかを記録します。",
      blocked:
        "「ブロックされた」なら CSP の img-src がブロックしています。「動作した」なら外部画像が許可されているため、GET で状態を変更できる API がないかも確認してください。",
    },
    zh: {
      expected: "从不存在的 .invalid 域名加载图片，并记录 CSP 是否拦截。",
      blocked:
        "“已拦截”表示 CSP img-src 生效。“已生效”表示允许外部图片，还应确认没有可通过 GET 修改数据的接口。",
    },
  },
  "token-exfil": {
    ko: {
      expected:
        "격리된 iframe이 바깥 페이지의 스토리지에 접근할 수 있는지만 확인합니다. '차단됨'이 정상이며 저장된 값은 읽지 않습니다.",
      blocked:
        "격리된 iframe은 언제나 '차단됨'이 나옵니다. 다만 같은 페이지에서 실행된 XSS는 스토리지를 읽을 수 있으니 토큰은 HttpOnly 쿠키에 보관하세요.",
    },
    en: {
      expected:
        "An isolated iframe checks only whether it can reach the outer page’s storage. “Blocked” is correct, and no stored value is read.",
      blocked:
        "An isolated iframe always gets “Blocked”. XSS running in the page itself can still read storage, so keep tokens in HttpOnly cookies.",
    },
    ja: {
      expected:
        "隔離した iframe が外側のページのストレージにアクセスできるかだけを調べます。「ブロックされた」が正常で、保存された値は読みません。",
      blocked:
        "隔離した iframe では必ず「ブロックされた」になります。ただし同じページで動く XSS はストレージを読めるため、トークンは HttpOnly Cookie に保存してください。",
    },
    zh: {
      expected:
        "隔离的 iframe 只检查能否访问外层页面的存储。“已拦截”才正常，且不会读取任何存储的值。",
      blocked:
        "隔离的 iframe 始终会显示“已拦截”。但在同一页面中运行的 XSS 仍可读取存储，因此请把 token 放在 HttpOnly Cookie 中。",
    },
  },
};
