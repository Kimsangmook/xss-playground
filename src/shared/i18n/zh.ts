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
    examples: "场景",
    learn: "学习笔记",
    forum: "论坛",
    github: "GitHub",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
  },
  home: {
    aboutHeading: "关于作者",
    aboutBody: [
      "我是前端开发者 Sangmook Kim。我创建这个平台是为了帮助开发者理解 XSS 数据流和渲染防护。",
      "在模拟器中，攻击代码会在隔离的 iframe 中真实执行，您可以更换输出位置和防御方式来比较结果。",
    ],
    contact: "联系",
    intentHeading: "项目意图",
    intentBody: [
      "在嵌入式场景中选择操作后，预期行为会显示在模拟日志中。部分场景可打开站内目标页面的预览。",
      "复制的 iframe 默认启用沙盒，并允许执行脚本以运行模拟界面。",
    ],
    threatsHeading: "XSS 主要威胁",
    threatsIntro:
      "参考 Hacker101 CTF 和 PortSwigger Web Security Academy 的 XSS 资料，整理了本项目要测试的风险。",
    threats: [
      {
        title: "反射型 XSS",
        body: "查询参数、搜索词、错误消息等当前请求中的数据未经正确输出编码就被立即反射到 HTML 中。",
      },
      {
        title: "存储型 XSS",
        body: "评论、个人资料、文档正文等已保存的输入，之后以可执行内容的形式显示给其他用户。",
      },
      {
        title: "DOM 型 XSS",
        body: "客户端代码把 location、hash、postMessage 等不可信的值写入 innerHTML、eval 等危险位置。",
      },
      {
        title: "绕过过滤器 / CSP",
        body: "事件处理器、SVG/MathML、javascript: URL、编码与模板语法可能绕过薄弱黑名单或不完整 CSP。",
      },
      {
        title: "滥用账号权限",
        body: "脚本一旦执行，就可以以用户权限发起请求、操纵页面，并利用该用户可访问的数据。",
      },
      {
        title: "钓鱼 / 信息泄露",
        body: "攻击者可能利用 iframe、覆盖层、通知、剪贴板和 postMessage 诱骗用户输入登录信息，或把可见信息发送到外部。",
      },
    ],
    sanitizationHeading: "HTML 净化实践指南",
    sanitizationIntro:
      "如果必须允许用户使用 HTML，不要依赖字符串替换或黑名单。应同时使用适合输出位置的编码和经过验证的净化器。",
    sanitizationCards: [
      {
        title: "DOMPurify",
        body: "常用的净化器，可移除 HTML、SVG、MathML 中可能被执行的危险内容。只在有意插入 HTML 的位置使用，例如 dangerouslySetInnerHTML、Markdown/MDX 输出或富文本。",
      },
      {
        title: "Node.js / SSR",
        body: "在服务端使用时需要 DOM 实现。在 Node.js 中请与最新的 jsdom 搭配，并共享配置进行测试，避免客户端与服务端的允许列表不一致。",
      },
      {
        title: "记录策略",
        body: "按功能记录允许的标签、属性、URL 协议和主机、iframe sandbox 以及 CSP。如果净化后的 HTML 又被其他渲染器改写，防护可能失效。",
      },
    ],
    sanitizationLinksHeading: "DOMPurify 与净化资料",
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
    howToUseHeading: "使用方法",
    howToUseSteps: [
      "在模拟器中运行示例，比较启用转义或 CSP 后结果的变化。",
      "打开场景查看防护措施。如果场景提供嵌入式模拟，可以选择操作查看模拟日志。",
      "在隔离的开发环境中嵌入演示时，请使用 iframe 的默认沙盒设置。",
    ],
    contributingHeading: "参与贡献",
    contributingBody: [
      "本项目公开源代码（source-available），但不允许将 fork 后的代码另行部署、再分发或用于商业用途。",
      "欢迎提交想法、缺陷报告、翻译改进和新场景建议。请先在 Issue 中讨论；获得认可后，您会被添加为协作者，可在本仓库中创建分支并提交 PR。",
      "许可证与贡献政策全文请参阅 LICENSE 和 CONTRIBUTING.md。",
    ],
    contributingLinks: [
      {
        label: "提交 Issue",
        href: "https://github.com/Kimsangmook/xss-playground/issues/new/choose",
      },
      {
        label: "查看 Pull Request",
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
    sandboxMatrix: "不同 sandbox 策略下的行为",
    policy: "策略",
    expectedResult: "预期结果",
    noSandbox: "无 sandbox",
    scriptsOnly: 'sandbox="allow-scripts"',
    fullSandbox: 'sandbox="" (最严格)',
    sopBlocks: "无论是否设置 sandbox，Same-Origin Policy 都会直接拦截此场景。",
    works: "已生效",
    blocked: "已拦截",
    partial: "部分生效",
    actions: "执行",
    explanation: "说明",
    embedSnippet: "嵌入代码",
    embeddedBadge: "已嵌入",
    htmlSurfaceTitle: "HTML 输出检查项",
    domSurfaceTitle: "DOM 操作检查项",
    surfaceDescription:
      "测试的不是 iframe，而是用户输入输出到 HTML 或 DOM 的位置。",
    copySnippet: "复制嵌入代码",
  },
  categories: {
    html: "HTML 注入",
    dom: "DOM XSS",
    protocol: "URL / 协议",
    context: "上下文逃逸",
    file: "文件上传",
    content: "用户内容",
    navigation: "页面跳转",
    communication: "通信",
    exfil: "数据窃取",
    phishing: "钓鱼",
    delayed: "延迟 / 连续",
    annoyance: "干扰",
    probe: "探测",
  },
};
