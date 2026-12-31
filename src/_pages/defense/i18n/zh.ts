import type { IDefenseI18n } from "./types";

export const zh: IDefenseI18n = {
  seoTitle: "XSS 防御方法 - 修复前后代码与净化库的实战注意事项",
  seoDescription:
    "按输出位置整理 XSS 防御方法，并给出修复前后的代码。涵盖接入 DOMPurify 等净化库后格式丢失或仍然执行的情况，以及修复后用同一段测试代码复测的方法。",
  title: "XSS 防御方法",
  summary:
    "防御方法取决于值输出到哪里。这里整理了各个输出位置修复前后的代码，以及接入净化库之后会遇到的问题。修复之后，请用关联的测试代码复测。",
  tocLabel: "本页内容",
  labels: {
    before: "修复前",
    after: "修复后",
    recheck: "用这段测试代码复测",
  },
  principles: {
    title: "三条原则",
    intro: "从下面三种方法里选出与输出位置对应的那一种。",
    headers: { method: "方法", does: "作用", where: "适用场景" },
    rows: [
      {
        method: "转义（编码）",
        does: "让值按原样显示为文字。<code>&lt;</code> 会作为字符输出，而不是被解析成标签。",
        where: "评论、昵称、搜索词等以文本显示的值。大多数值都属于这一类。",
      },
      {
        method: "净化（sanitize）",
        does: "保留 HTML，只移除可能被执行的部分。",
        where: "富文本、Markdown 渲染结果等必须以 HTML 显示的值。",
      },
      {
        method: "校验",
        does: "不符合允许的格式就拒绝。",
        where: "URL 的协议和域名、颜色、尺寸等格式固定的值。",
      },
    ],
    notes: [
      "处理要放在输出时，而不是存储时。同一个值可能分别输出到 HTML、属性、URL 和 script 块，每个位置需要的处理都不一样。在输出时处理，还能一并拦住过去存入的值和延后执行的值。",
      "只需要显示为文本的值不要交给净化库。转义更简单，也更安全。",
    ],
  },
  byOutput: {
    title: "各输出位置的修复前后",
    intro:
      "示例是不依赖框架的 JavaScript。它们只作为文字显示，不会在本页执行。",
    items: {
      "html-text": {
        title: "HTML 文本",
        body: "用字符串拼接 HTML 时，值里的标签会被直接解析。请创建元素并用 <code>textContent</code> 写入。",
      },
      attribute: {
        title: "HTML 属性",
        body: "属性值可以闭合引号逃逸出来，再加上 <code>onerror</code> 之类的事件处理器。不要拼接字符串，请使用 <code>setAttribute</code>。昵称、图片说明这类看起来无关紧要的值就属于这里。",
      },
      url: {
        title: "URL",
        body: "写入 <code>href</code> 和 <code>src</code> 的值只靠转义防不住，因为 <code>javascript:</code> 这类协议按原样就会执行。请用浏览器的 URL 解析器解析，只放行白名单里的协议。自己实现解码规则会漏掉编码绕过。",
      },
      "script-block": {
        title: "script 块",
        body: "<code>JSON.stringify</code> 会处理引号，但不会处理 <code>&lt;/script&gt;</code>。值里的 <code>&lt;/script&gt;</code> 一旦闭合了脚本块，后面的内容就会被当作 HTML 解析。请把 <code>&lt;</code> 替换成 <code>\\u003c</code>。JSON-LD 也一样。",
      },
      dom: {
        title: "DOM 操作",
        body: "从 <code>location</code>、<code>postMessage</code>、本地存储读到的值不经过服务器，服务端的防御对它们不起作用。不要把它们传给 <code>innerHTML</code>、<code>insertAdjacentHTML</code> 或 <code>document.write</code>。",
      },
      css: {
        title: "CSS",
        body: "把值拼进 style 字符串，就可以注入其他属性或 <code>url()</code>。只把校验过格式的值写入单个属性。",
      },
    },
  },
  framework: {
    title: "在 React 和 Next.js 中",
    intro:
      "React 会自动转义用 <code>{value}</code> 写入的值。剩下的风险集中在自动转义不生效的四个地方。",
    headers: { place: "位置", why: "为什么危险", fix: "防御" },
    rows: [
      {
        place: "<code>dangerouslySetInnerHTML</code>",
        why: "字符串会原样变成 HTML。",
        fix: "只传入净化后的值。",
      },
      {
        place: "<code>href</code>、<code>src</code>",
        why: "React 18 及更早版本不校验协议。React 19 会拦截 <code>javascript:</code> URL，但不检查其他协议和域名。",
        fix: "先经过上面的 URL 校验。",
      },
      {
        place: "写入 script 的 JSON",
        why: "JSON-LD 和初始数据是用 <code>dangerouslySetInnerHTML</code> 写入的。",
        fix: "把 <code>&lt;</code> 替换成 <code>\\u003c</code>。",
      },
      {
        place: "通过 ref 操作 DOM",
        why: "<code>ref.current.innerHTML</code> 不经过 React。",
        fix: "使用 <code>textContent</code>，或者通过 state 渲染。",
      },
    ],
    notes: [
      "把净化集中在一个组件里。如果只有这一个组件使用 <code>dangerouslySetInnerHTML</code>，评审和搜索都会容易得多。",
      "在 Next.js 的 Route Handler 或 API Route 里用字符串拼 HTML 作为响应时，React 的自动转义不会生效。请检查回调页面和错误页面。",
      "Vue 的 <code>v-html</code>、服务端模板里关闭转义的语法（EJS 的 <code>&lt;%- %&gt;</code>、Jinja 的 <code>|safe</code>）与 <code>dangerouslySetInnerHTML</code> 是同一类位置。",
    ],
  },
  sanitize: {
    title: "净化库的实战注意事项",
    intro:
      "接入净化库并不是终点。下面整理了接入之后正常格式丢失的情况，以及接入之后仍然留有可执行路径的情况。示例以 DOMPurify 为准。",
    log: {
      title: "上线之前，先确认会删掉什么",
      body: "给线上服务接入净化库时，被删掉的不只是危险代码。编辑器使用的自定义属性、用户有意添加的正常格式也会一起被删，已有内容因此显示错乱。因为默认白名单并不了解你的编辑器。",
      defaults:
        "DOMPurify 3.5 的默认配置会删除不以 <code>data-</code> 开头的自定义属性、自定义元素、链接的 <code>target</code> 以及 <code>iframe</code>，会保留 <code>style</code>、<code>class</code> 和 <code>form</code>。",
      steps: [
        "对已存储的内容跑一遍净化，结果不用于页面，只把被删除的标签名和属性名记到日志里。",
        "按出现频率查看这些名称，区分正常格式和危险内容。",
        "只把正常格式加入白名单，并记录加入的原因。",
        "上线之后继续记录日志，观察有没有新的内容被删除。",
      ],
      codeLabel: "收集被删除的标签名和属性名",
      notes: [
        "如果已经确认存在可以执行的漏洞，不要一边收集日志一边等。先上线拦住，再根据日志把被误删的格式加回白名单。",
        "日志里只记录标签名和属性名。值里包含用户内容和攻击字符串。",
        "以 <code>on</code> 开头的属性、<code>script</code>、<code>srcdoc</code>，出现得再多也不要加入白名单。",
      ],
    },
    bypass: {
      title: "接入之后仍然执行的情况",
      items: {
        reassemble: {
          title: "把净化后的值重新拼成 HTML",
          body: "写入页面之后再取出属性值拼接成字符串，这一刻就产生了新的 HTML。净化必须是写入页面之前的最后一步。",
        },
        screens: {
          title: "只净化了一个页面",
          body: "同一篇内容会分别输出到阅读页、编辑页、预览和管理后台。请找出所有输出的位置，逐个页面确认。",
        },
        tagName: {
          title: "编辑器用输入值生成标签名或属性",
          body: "用标题级别之类的值拼出标签名，就会出现一条不经过净化库的路径。标签名只能从预先定好的列表里选。",
        },
        finalHtml: {
          title: "存储格式和最终 HTML 不一样",
          body: "即使在保存前过滤了编辑器 JSON 或 Markdown，渲染器生成的 HTML 也是另一回事。请以最终 HTML 为准进行净化。",
        },
        notHtml: {
          title: "script 块和服务端直接生成的响应不在范围内",
          body: "HTML 净化库保护不了 script 里的 JSON，也保护不了用字符串拼出来的回调页面。请另外应用上面的 script 块处理。",
        },
        iframe: {
          title: "允许了 iframe 却没有限制地址",
          body: "如果为了嵌入内容而放开 iframe 标签，请用白名单校验 <code>src</code> 的域名，并加上 <code>sandbox</code>。不要允许 <code>srcdoc</code>。",
        },
        nonScript: {
          title: "不是脚本的内容会留下来",
          body: "<code>style</code>、<code>class</code>、<code>form</code> 在默认配置下会保留，可以用来遮盖页面或伪造输入表单。如果用户内容用不到，就把它们加入禁用列表。",
        },
      },
    },
    ops: {
      title: "运营过程中出现的问题",
      items: [
        {
          title: "服务端和浏览器的结果不一致",
          body: "服务端渲染时净化库运行在 jsdom 上，配置或版本不同，结果就会不同。请用同一个文件共享配置，并用同样的输入测试两端。",
        },
        {
          title: "白名单越放越宽",
          body: "每来一个需求就加标签和属性，最后没人知道当初为什么放开。请为每一项写明原因，并用测试固定预期输出。",
        },
        {
          title: "版本太旧会留下绕过",
          body: "利用浏览器解析差异的绕过，会随着净化库版本升级被修复。请把升级净化库当作安全工作来对待。",
        },
        {
          title: "链接的 target 被删掉",
          body: '如果需要在新标签页打开链接，请允许 <code>target</code>，并在钩子里一并加上 <code>rel="noopener noreferrer"</code>。',
        },
      ],
      linkCodeLabel: "允许 target 并加上 rel",
    },
  },
  isolation: {
    title: "隔离嵌入内容和用户文件",
    intro:
      "用 iframe 嵌入外部页面，或者展示用户上传的文件时，编码是防不住的。即使代码执行了，也要通过隔离让它碰不到你的服务。",
    items: [
      {
        title: "域名白名单",
        body: "确定哪些域名可以在 iframe 中打开。允许任意地址，就等于允许钓鱼页面、强制跳转和向外发送数据。",
      },
      {
        title: "sandbox 从最严格的值开始",
        body: "只把需要的权限逐个加到 <code>sandbox</code> 上。除非是你信任的域名，否则不要给 <code>allow-top-navigation</code>、<code>allow-popups</code>、<code>allow-forms</code>、<code>allow-downloads</code>。给同源内容同时加上 <code>allow-scripts</code> 和 <code>allow-same-origin</code>，沙箱就形同虚设。",
      },
      {
        title: "尽量少委托权限",
        body: "不要通过 <code>allow</code> 属性交出全屏、自动播放、剪贴板等权限。嵌入内容的尺寸由父页面固定，并标明这是外部内容。",
      },
      {
        title: "用户文件放在另一个源",
        body: "上传的文件请放在不带 Cookie 的独立域名下提供。在响应中加上 <code>Content-Security-Policy: sandbox</code>，Content-Type 使用服务端校验过的值。",
      },
    ],
    message: {
      title: "接收 postMessage 的一方",
      items: [
        "比较 <code>event.origin</code> 是否与允许的源完全相同。<code>endsWith</code> 这类部分匹配可以被绕过。",
        "只处理预先约定的 type 和结构的消息，不要把内容作为 HTML 输出，也不要跳转到消息里的 URL。",
        '发送时把 <code>targetOrigin</code> 指定为接收方的源，而不是 <code>"*"</code>。最安全的做法是不通过消息传递 token。',
      ],
    },
  },
  myths: {
    title: "常见误解",
    headers: { myth: "误解", fact: "实际情况" },
    rows: [
      {
        myth: "用了 React 或 Vue 就安全了",
        fact: "自动转义只对文本绑定生效。<code>dangerouslySetInnerHTML</code>、<code>v-html</code>、URL 属性和直接的 DOM 操作依然存在风险。",
      },
      {
        myth: "在输入时过滤就够了",
        fact: "同一个值会分别输出到 HTML、属性、URL 和 script，每个位置的危险字符都不一样。后来新增的页面和历史数据也拦不住。",
      },
      {
        myth: "删掉 script 标签就够了",
        fact: "事件处理器属性、<code>javascript:</code> URL 和 SVG 同样可以执行。要用白名单管理，而不是黑名单。",
      },
      {
        myth: "接入了净化库就万事大吉",
        fact: "正如上面的注意事项所说，仍然会留下不经过净化库的路径。",
      },
      {
        myth: "有 CSP 就行了",
        fact: "CSP 是减轻遗漏路径危害的辅助手段。策略里只要有 <code>'unsafe-inline'</code>，就拦不住内联脚本。",
      },
    ],
  },
  extra: {
    title: "辅助防御",
    intro: "即使输出处理有遗漏，这些配置也能减轻危害。它们不能代替输出处理。",
    items: [
      {
        title: "CSP",
        body: "使用基于 nonce 的 <code>script-src</code>，注入的内联脚本和事件处理器就不会执行。用 <code>img-src</code> 限制图片域名，还能阻止 img 标签向任意地址发请求。",
      },
      {
        title: "启用 Trusted Types",
        body: "在 CSP 中加入 <code>require-trusted-types-for 'script'</code> 之后，把字符串直接传给 <code>innerHTML</code> 这类 sink 时会抛出异常，遗漏的路径在开发阶段就能发现。启用前请确认浏览器的支持范围。",
      },
      {
        title: "Cookie",
        body: "给会话 Cookie 加上 <code>HttpOnly</code>，脚本就读不到它。设为 <code>SameSite=Lax</code> 或更严格时，其他站点发起的 POST 和图片请求不会带上 Cookie。不要用 GET 接收会改变状态的请求。",
      },
    ],
    codeLabel: "响应头示例",
  },
  verify: {
    title: "修复后的确认",
    intro: "在认定已经修好之前，请用同一段测试代码复测。",
    steps: [
      "在每一项关联的场景里复制测试代码。",
      "在你有权限的开发环境中，把它重新放到修复前能执行的位置。",
      "如果没有跳转到确认页面，说明这条路径已经堵住了。在输出同一个值的其他页面上重复这一步。",
    ],
    checkLink: "选择你的服务里有的功能进行检测",
    skillLink: "用 AI 编程工具检测全部代码",
    learnLink: "在学习笔记中查看攻击面和威胁",
  },
};
