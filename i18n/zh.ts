import type { IDictionary } from "./types";

export const zh: IDictionary = {
  site: {
    name: "XSS Playground",
    tagline: "XSS 数据流与防护场景",
    description:
      "通过模拟场景学习存储型、反射型和 DOM 型 XSS 的数据流及渲染防护的公开平台。",
    keywords: [
      "XSS 测试",
      "iframe 安全",
      "Web 安全",
      "postMessage 校验",
      "CSP",
      "sandbox",
      "DOM XSS",
      "安全培训",
    ],
  },
  nav: {
    primary: "主导航",
    languages: "语言",
    home: "首页",
    simulator: "模拟器",
    examples: "Examples",
    learn: "学习笔记",
    forum: "论坛",
    github: "GitHub",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
  },
  home: {
    copyReadyLabel: "代码片段",
    openDetails: "查看详情与变体",
    aboutHeading: "About",
    aboutBody: [
      "我是前端开发者 Sangmook Kim。我创建这个平台是为了帮助开发者理解 XSS 数据流和渲染防护。",
      "在流程模拟器中，可以跟踪输入经过存储到渲染的过程，并比较文本预览与预期结果。",
    ],
    contact: "联系",
    intentHeading: "项目意图",
    intentBody: [
      "在嵌入式场景中选择操作后，预期行为会显示在模拟日志中。部分场景可打开站内目标页面的预览。",
      "复制的 iframe 默认启用沙盒，并允许执行脚本以运行模拟界面。",
    ],
    threatsHeading: "XSS 威胁地图",
    threatsIntro:
      "参考 Hacker101 CTF 的 XSS Playground 分类与 PortSwigger Web Security Academy 指南，本站将需要测试的风险整理如下。",
    threats: [
      {
        title: "Reflected XSS",
        body: "查询参数、搜索词、错误消息等当前请求中的数据未经正确输出编码就被立即反射到 HTML 中。",
      },
      {
        title: "Stored XSS",
        body: "评论、资料、文档正文等已保存的用户输入随后被其他用户以活动内容形式渲染。",
      },
      {
        title: "DOM-based XSS",
        body: "客户端代码读取 location、hash、postMessage 等不可信值，并写入 innerHTML 或字符串计时器等危险 sink。",
      },
      {
        title: "Filter / CSP bypass",
        body: "事件处理器、SVG/MathML、javascript: URL、编码与模板语法可能绕过薄弱黑名单或不完整 CSP。",
      },
      {
        title: "Account abuse",
        body: "脚本一旦执行，就可以以用户权限发起请求、操纵页面，并利用该用户可访问的数据。",
      },
      {
        title: "Phishing / exfiltration",
        body: "iframe、覆盖层、通知、剪贴板和 postMessage 可能诱导用户输入机密，或把可观察信息发送到外部。",
      },
    ],
    sanitizationHeading: "Sanitize 实践指南",
    sanitizationIntro:
      "如果产品功能必须允许 HTML，不要依赖字符串替换或黑名单。应将按上下文输出编码与经过验证的 sanitizer 策略结合起来。",
    sanitizationCards: [
      {
        title: "DOMPurify",
        body: "DOMPurify 是常用的 sanitizer，可从 HTML、SVG、MathML 中移除可执行风险。只在确实需要渲染 HTML 的位置使用，例如 dangerouslySetInnerHTML、Markdown/MDX 输出或富文本渲染。",
      },
      {
        title: "Node.js / SSR",
        body: "服务端 sanitize 需要 DOM 实现。在 Node.js 中应将 DOMPurify 与最新 jsdom 组合使用，并测试客户端与服务端 allowlist 不会漂移。",
      },
      {
        title: "策略文档化",
        body: "按功能记录允许的标签、属性、URL protocol/host、iframe sandbox 与 CSP。如果 sanitize 后又被其他 renderer 改写 HTML，防护效果可能被破坏。",
      },
    ],
    sanitizationLinksHeading: "DOMPurify / sanitize 资料",
    sanitizationLinks: [
      {
        label: "DOMPurify GitHub",
        href: "https://github.com/cure53/DOMPurify",
      },
      {
        label: "DOMPurify npm",
        href: "https://www.npmjs.com/package/dompurify",
      },
      {
        label: "DOMPurify on Node.js",
        href: "https://github.com/cure53/DOMPurify?tab=readme-ov-file#running-dompurify-on-the-server",
      },
      {
        label: "OWASP HTML Sanitization",
        href: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html#html-sanitization",
      },
    ],
    referencesHeading: "参考资料",
    references: [
      {
        label: "Hacker101 CTF write-ups",
        href: "https://github.com/8r0wn13/hacker101_ctf",
      },
      {
        label: "PortSwigger XSS overview",
        href: "https://portswigger.net/web-security/cross-site-scripting",
      },
      {
        label: "PortSwigger XSS cheat sheet",
        href: "https://portswigger.net/web-security/cross-site-scripting/cheat-sheet",
      },
      {
        label: "PayloadsAllTheThings XSS",
        href: "https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/XSS%20Injection/README.md",
      },
    ],
    scenariosHeading: "场景",
    scenariosIntro:
      "展开分类即可查看场景说明和代码片段。详情页介绍相关的浏览器行为与防护措施。",
    howToUseHeading: "使用方法",
    howToUseSteps: [
      "在流程模拟器中选择示例，比较输入和预期渲染结果。",
      "打开场景查看防护措施。如果场景提供嵌入式模拟，可以选择操作查看模拟日志。",
      "在隔离的开发环境中嵌入演示时，请使用 iframe 的默认沙盒设置。",
    ],
    contributingHeading: "贡献 (Issues / PR)",
    contributingBody: [
      "本项目采用 source-available 许可证。源代码公开供查看与贡献，但不允许 fork 后另行部署、镜像或用于商业服务。",
      "欢迎提交想法、缺陷报告、翻译改进与新场景建议。请先在 Issue 中讨论方案；获得认可后可被加为 collaborator，直接在本仓库中创建分支并提交 PR，避免长期维护 fork。",
      "完整政策见 LICENSE 与 CONTRIBUTING.md。",
    ],
    contributingLinks: [
      {
        label: "提交 Issue",
        href: "https://github.com/Kimsangmook/xss-playground/issues/new/choose",
      },
      {
        label: "Pull Requests",
        href: "https://github.com/Kimsangmook/xss-playground/pulls",
      },
      {
        label: "CONTRIBUTING.md",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/CONTRIBUTING.md",
      },
      {
        label: "LICENSE",
        href: "https://github.com/Kimsangmook/xss-playground/blob/main/LICENSE",
      },
    ],
  },
  scenarioPage: {
    sandboxMatrix: "按 sandbox 策略的行为",
    policy: "策略",
    expectedResult: "预期结果",
    noSandbox: "无 sandbox",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (最严)',
    sopBlocks: "此场景由 Same-Origin Policy 直接阻止，与 sandbox 无关。",
    works: "通过",
    blocked: "阻止",
    partial: "部分",
    actions: "执行",
    explanation: "说明",
    embedSnippet: "Embed 代码",
    embedSnippetDescription:
      "此代码使用专用嵌入页面。粘贴到您的服务后检查渲染或拦截行为。",
    embeddedBadge: "EMBEDDED",
    htmlSurfaceTitle: "HTML payload 测试",
    domSurfaceTitle: "DOM sink 测试",
    surfaceDescription:
      "该场景测试用户输入在 HTML/DOM 中的渲染方式，而非 iframe sandbox 行为。",
    sandboxPresetLabels: [
      "无 sandbox (默认行为)",
      'sandbox="" (最严)',
      'sandbox="allow-scripts"',
      'sandbox="allow-scripts allow-same-origin"',
      'sandbox="allow-scripts allow-top-navigation"',
      'sandbox="allow-scripts allow-forms allow-popups"',
    ],
    copySnippet: "复制",
    copied: "已复制",
    copyFailed: "复制失败",
    unrestrictedSandboxWarning:
      "当前代码没有 sandbox 限制，仅用于观察行为，不应作为生产环境默认配置。",
  },
  scenarios: {},
  categories: {
    html: "HTML Injection",
    dom: "DOM XSS",
    protocol: "URL / Protocol",
    context: "Context Breakout",
    file: "File Upload",
    content: "User Content",
    navigation: "Navigation",
    communication: "Communication",
    exfil: "Exfiltration",
    phishing: "Phishing",
    delayed: "Delayed / Chained",
    annoyance: "Annoyance",
    probe: "Probe",
  },
};
