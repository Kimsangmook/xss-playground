/**
 * 입력한 코드를 실행하는 두 겹의 sandbox iframe.
 *
 * 바깥(shell): 우리 화면이 만드는 iframe. 입력을 담지 않은 고정 코드만 돌고,
 *   CSP의 frame-src로 안쪽 iframe이 다른 주소로 이동하는 것을 막는다.
 * 안쪽(page): 가짜 페이지와 입력한 코드가 실행된다. 맨 앞의 하네스가
 *   실제로 일어난 일을 바깥으로 알린다.
 *
 * 두 iframe 모두 sandbox="allow-scripts"뿐이라 origin이 없다.
 * 우리 사이트의 쿠키, 저장소, DOM에 닿을 수 없다.
 */

/** 안팎 문서에 모두 거는 정책. 인라인 스크립트만 돌고 요청은 하나도 나가지 않는다. */
export const RUNNER_CSP =
  "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'";

/** CSP 방어를 고르면 가짜 페이지에 더하는 정책. nonce가 없는 인라인 코드를 막는다. */
export const strictCsp = (nonce: string) =>
  `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'`;

export const RUNNER_SANDBOX = "allow-scripts";

/** 한 번 실행에서 받는 로그 수와 한 줄의 길이 */
export const MAX_EVENTS = 100;
export const MAX_DETAIL = 300;

/** 값을 인라인 스크립트에 넣는다. 태그가 닫히지 않게 꺾쇠를 바꾼다. */
export const toInlineJson = (value: unknown) =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

export interface IHarnessConfig {
  /** 이번 실행의 이름. 지난 실행의 메시지를 버리는 데 쓴다. */
  key: string;
  payload: string;
  /** DOM 경로에서 주소의 # 뒤에 둘 값 */
  hash: string | null;
  cookie: string;
  storage: Record<string, string>;
  /** 가짜 페이지가 원래 가진 스크립트. 입력한 코드와 구별한다. */
  trusted: string[];
}

/*
 * 안쪽 문서의 맨 앞에서 도는 코드. 문자열로 두어 빌드가 바꾸지 않게 한다.
 * 인라인 스크립트 안이라 "<script"를 그대로 적지 않는다.
 */
const HARNESS_SOURCE = String.raw`(function (cfg) {
  "use strict";
  var post = window.parent.postMessage.bind(window.parent);
  var own = document.currentScript;
  var sent = 0;
  var last = "";
  var text = function (value) {
    try { return String(value); } catch (error) { return "[object]"; }
  };
  var send = function (kind, detail) {
    var line = text(detail == null ? "" : detail).slice(0, ${"__MAX_DETAIL__"});
    var sig = kind + "\n" + line;
    /* 정책이 둘이면 같은 차단이 두 번 온다. */
    if (sig === last && (kind === "request" || kind === "csp" || kind === "tamper")) return;
    if (sent >= ${"__MAX_SENT__"}) return;
    last = sig;
    sent += 1;
    post({ sim: cfg.key, kind: kind, detail: line }, "*");
  };
  var define = function (target, name, descriptor) {
    try { Object.defineProperty(target, name, descriptor); } catch (error) { /* 바꿀 수 없는 속성 */ }
  };

  /* 알림 창: sandbox가 진짜 창을 막으므로 부른 사실만 알린다. */
  ["alert", "confirm", "prompt"].forEach(function (name) {
    window[name] = function (message) {
      send("dialog", name + "(" + (arguments.length ? text(message) : "") + ")");
      return name === "confirm" ? true : name === "prompt" ? "" : undefined;
    };
  });
  window.print = function () { send("dialog", "print()"); };

  /* 가짜 쿠키와 저장소. origin이 없어 진짜 값은 읽을 수 없다. */
  var cookie = cfg.cookie;
  define(document, "cookie", {
    configurable: true,
    get: function () { send("read", "document.cookie = " + cookie); return cookie; },
    set: function (value) { send("tamper", "document.cookie = " + text(value)); }
  });
  ["localStorage", "sessionStorage"].forEach(function (name) {
    var data = name === "localStorage" ? cfg.storage : {};
    var has = function (key) { return Object.prototype.hasOwnProperty.call(data, key); };
    var read = function (key) {
      if (!has(key)) return null;
      send("read", name + "." + key + " = " + data[key]);
      return data[key];
    };
    var api = {
      getItem: function (key) { return read(text(key)); },
      setItem: function (key, value) { data[text(key)] = text(value); },
      removeItem: function (key) { delete data[text(key)]; },
      clear: function () { data = {}; },
      key: function (index) { var keys = Object.keys(data); return index < keys.length ? keys[index] : null; }
    };
    var store = new Proxy(api, {
      get: function (target, key) {
        if (key === "length") return Object.keys(data).length;
        if (key in target) return target[key];
        return typeof key === "string" && has(key) ? read(key) : undefined;
      },
      set: function (target, key, value) { data[text(key)] = text(value); return true; }
    });
    define(window, name, { configurable: true, get: function () { return store; } });
  });

  /* 팝업: 진짜 open을 불러 sandbox가 막는지 본다. */
  var open = window.open;
  window.open = function (url) {
    var opened = null;
    try { opened = open.apply(window, arguments); } catch (error) { opened = null; }
    if (!opened) send("popup", text(url == null ? "" : url));
    return opened;
  };

  /* CSP로 막지 못하는 연결 통로는 없앤다. */
  ["RTCPeerConnection", "webkitRTCPeerConnection", "RTCDataChannel"].forEach(function (name) {
    define(window, name, { value: undefined });
  });

  ["log", "info", "warn", "error"].forEach(function (name) {
    var original = console[name];
    console[name] = function () {
      send("console", Array.prototype.map.call(arguments, text).join(" "));
      if (original) original.apply(console, arguments);
    };
  });

  window.addEventListener("error", function (event) {
    if (event.message) send("error", event.message);
  }, true);
  window.addEventListener("unhandledrejection", function (event) {
    send("error", text(event.reason));
  });

  /* 막힌 요청과 막힌 인라인 코드는 브라우저가 알려 준다. */
  var base = document.baseURI.replace(/[^/]*$/, "");
  document.addEventListener("securitypolicyviolation", function (event) {
    var directive = event.effectiveDirective || event.violatedDirective || "";
    var uri = text(event.blockedURI || "");
    if (uri.indexOf(base) === 0) uri = uri.slice(base.length);
    if (directive.indexOf("script-src") === 0 && (uri === "inline" || uri === "eval")) {
      send("csp", directive + " " + uri);
      return;
    }
    send("request", directive + " " + uri);
  });

  /*
   * 스크립트가 실제로 돌았는지: 파서가 넣은 script는 닫는 태그에서 실행된다.
   * 그 직전에 맨 앞에 신호 한 줄을 붙여, 돌았을 때만 신호가 오게 한다.
   */
  define(window, cfg.key, { value: function () { send("exec", "<" + "script>"); } });
  var marker = "window[" + JSON.stringify(cfg.key) + "]();";
  var instrument = function (node) {
    if (node.nodeName !== "SCRIPT" || node === own || node.hasAttribute("src")) return;
    var type = (node.getAttribute("type") || "").trim().toLowerCase();
    if (type && type !== "module" && !/^(text|application)\/(java|ecma)script$/.test(type)) return;
    var code = node.textContent || "";
    if (code.indexOf(marker) === 0 || cfg.trusted.indexOf(code) !== -1) return;
    node.textContent = marker + code;
  };

  /* 가짜 페이지의 머리가 바뀌면 페이지가 변조된 것이다. */
  var sealed = false;
  var factsTimer = 0;
  var factsSent = 0;
  var norm = function (value) { return text(value).replace(/\s+/g, " ").trim(); };
  var describe = function (element) {
    return "<" + element.tagName.toLowerCase() + "> " + norm(element.textContent).slice(0, 80);
  };
  var reportFacts = function () {
    factsTimer = 0;
    if (factsSent >= 40 || !document.body) return;
    factsSent += 1;
    var main = document.querySelector("main") || document.body;
    var needle = norm(cfg.payload);
    var asText = needle !== "" && norm(main.innerText).indexOf(needle) !== -1;
    var armed = false;
    var elements = main.querySelectorAll("*");
    for (var i = 0; i < elements.length; i += 1) {
      var element = elements[i];
      if ((element.tagName === "INPUT" || element.tagName === "TEXTAREA") && needle !== "" && norm(element.value).indexOf(needle) !== -1) asText = true;
      if ((element.tagName === "A" || element.tagName === "AREA") && element.protocol === "javascript:") armed = true;
      for (var j = 0; j < element.attributes.length; j += 1) {
        if (element.attributes[j].name.indexOf("on") === 0) armed = true;
      }
    }
    post({ sim: cfg.key, kind: "facts", asText: asText, armed: armed }, "*");
  };
  var scheduleFacts = function () {
    if (!factsTimer && document.readyState === "complete") factsTimer = setTimeout(reportFacts, 60);
  };
  new MutationObserver(function (records) {
    records.forEach(function (record) {
      var i;
      var node;
      var head = document.querySelector("header");
      for (i = 0; i < record.addedNodes.length; i += 1) {
        node = record.addedNodes[i];
        if (node.nodeName === "MAIN") sealed = true;
        instrument(node);
        if (node.querySelectorAll) Array.prototype.forEach.call(node.querySelectorAll("script"), instrument);
      }
      if (!sealed) return;
      for (i = 0; i < record.removedNodes.length; i += 1) {
        node = record.removedNodes[i];
        if (node.nodeName === "HEADER" || node.nodeName === "MAIN") send("tamper", "<" + node.nodeName.toLowerCase() + "> removed");
      }
      var element = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (element && head && head.contains(element)) send("tamper", describe(element));
      else if (record.type === "attributes" && record.attributeName === "style" && (element === document.body || element === document.documentElement)) {
        send("tamper", "<" + element.tagName.toLowerCase() + " style> " + element.getAttribute("style"));
      }
    });
    scheduleFacts();
  }).observe(document, { childList: true, subtree: true, attributes: true, characterData: true });

  /* 인라인 이벤트 핸들러: 이벤트가 닿은 요소에 on* 속성이 있고 함수로 읽히면 실행된다. */
  var seen = typeof WeakSet === "function" ? new WeakSet() : null;
  var onEvent = function (event) {
    if (seen) { if (seen.has(event)) return; seen.add(event); }
    var name = "on" + event.type;
    var path = event.composedPath ? event.composedPath() : [event.target];
    if (!event.bubbles) path = path.slice(0, 1);
    for (var i = 0; i < path.length; i += 1) {
      var element = path[i];
      if (element === window || element === document) element = document.body;
      if (!element || element.nodeType !== 1 || !element.hasAttribute(name)) continue;
      var handler = null;
      try { handler = element === document.body && name in window ? window[name] || element[name] : element[name]; } catch (error) { handler = null; }
      if (typeof handler === "function") send("exec", "<" + element.tagName.toLowerCase() + " " + name + ">");
    }
  };
  var types = {};
  [HTMLElement.prototype, window, document].forEach(function (source) {
    for (var name in source) if (name.indexOf("on") === 0) types[name.slice(2)] = true;
  });
  /* 듣기만 해도 권한 정책 경고가 나는 이벤트는 뺀다. */
  ["unload", "beforeunload", "devicemotion", "deviceorientation", "deviceorientationabsolute"].forEach(function (type) {
    delete types[type];
  });
  Object.keys(types).forEach(function (type) {
    window.addEventListener(type, onEvent, true);
    document.addEventListener(type, onEvent, true);
  });

  /* 제자리 링크는 이동으로 치지 않는다. 그대로 두면 우리 주소로 가려다 막혀 페이지가 사라진다. */
  var linkOf = function (event) {
    return event.target && event.target.closest ? event.target.closest("a[href], area[href]") : null;
  };
  document.addEventListener("click", function (event) {
    var link = linkOf(event);
    var href = link ? link.getAttribute("href") || "" : "x";
    if (href === "" || href.charAt(0) === "#") event.preventDefault();
  }, true);
  /*
   * javascript: 링크. Chromium은 origin이 없는 sandbox에서 이 주소를 실행하지 않는다.
   * 다른 핸들러가 막지 않은 클릭이면 같은 페이지에서 대신 실행한다.
   * 신호를 코드 앞에 붙여, CSP가 막거나 문법이 틀리면 신호가 오지 않는다.
   */
  window.addEventListener("click", function (event) {
    var link = linkOf(event);
    if (!link || link.protocol !== "javascript:" || event.defaultPrevented) return;
    event.preventDefault();
    var code = link.href.slice(11);
    try { code = decodeURIComponent(code); } catch (error) { /* 풀 수 없는 주소는 그대로 */ }
    define(window, cfg.key + "_url", { configurable: true, value: function () { send("exec", "javascript: URL"); } });
    (0, eval)("window[" + JSON.stringify(cfg.key + "_url") + "]();" + code);
  });

  if (cfg.hash !== null) {
    try { window.location.hash = cfg.hash; } catch (error) { /* 주소를 바꿀 수 없는 브라우저 */ }
  }
  window.addEventListener("message", function (event) {
    if (event.source === window.parent) send("message", "event.origin = " + event.origin + ", data = " + text(event.data));
  });
  window.addEventListener("load", function () { setTimeout(reportFacts, 0); });
  if (own && own.parentNode) own.parentNode.removeChild(own);
})`
  .replace("__MAX_DETAIL__", String(MAX_DETAIL))
  .replace("__MAX_SENT__", String(MAX_EVENTS + 50));

/** 안쪽 문서의 head 맨 앞에 넣는 스크립트 */
export const buildHarnessScript = (config: IHarnessConfig, nonce?: string) =>
  `<script${nonce ? ` nonce="${nonce}"` : ""}>${HARNESS_SOURCE}(${toInlineJson(
    config
  )});</script>`;

/** 바깥 문서의 주소. 우리 화면의 CSP를 물려받지 않도록 srcdoc 대신 주소로 연다. */
export const SHELL_PATH = "/simulator/frame.html";

/**
 * 바깥 문서의 응답 헤더. 주소를 직접 열어도 origin이 없는 채로 열리고,
 * 다른 사이트는 이 문서를 iframe에 넣을 수 없다.
 */
export const SHELL_HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Content-Security-Policy": `${RUNNER_CSP}; sandbox ${RUNNER_SANDBOX}; frame-ancestors 'self'`,
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};

/** 바깥 문서가 열린 뒤 우리 화면이 메시지로 한 번 보내는 값 */
export interface IShellConfig {
  key: string;
  /** 안쪽 iframe에서 실행할 문서 */
  html: string;
  message: string | null;
  title: string;
}

const SHELL_SOURCE = String.raw`(function () {
  "use strict";
  /* origin이 없는 문서라도 location.origin은 문서를 받아 온 우리 사이트의 주소다. */
  var home = location.origin;
  var cfg = null;
  var frame = null;
  var relayed = 0;
  var up = function (message) {
    message.sim = cfg.key;
    window.parent.postMessage(message, home);
  };
  var clip = function (value) {
    try { return String(value).slice(0, ${"__MAX_DETAIL__"}); } catch (error) { return ""; }
  };
  var start = function () {
    var loads = 0;
    frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "__SANDBOX__");
    frame.setAttribute("title", cfg.title);
    frame.srcdoc = cfg.html;
    frame.addEventListener("load", function () {
      loads += 1;
      if (loads !== 1) return;
      up({ kind: "loaded" });
      if (cfg.message !== null && frame.contentWindow) frame.contentWindow.postMessage(cfg.message, "*");
    });
    document.body.appendChild(frame);
  };
  /* 안쪽 iframe이 다른 주소로 가려 하면 frame-src가 막고 여기로 알린다. */
  document.addEventListener("securitypolicyviolation", function (event) {
    if (cfg) up({ kind: "navigate", detail: clip(event.blockedURI) });
  });
  window.addEventListener("message", function (event) {
    var data = event.data;
    /* 실행할 문서는 이 문서를 품은 우리 화면에서만, 한 번만 받는다. */
    if (event.source === window.parent) {
      if (event.origin !== home) return;
      if (cfg) {
        if (data === "ping") up({ kind: "pong" });
      } else if (data && data.type === "run") {
        cfg = data.config;
        start();
      }
      return;
    }
    if (!frame || event.source !== frame.contentWindow || !data || data.sim !== cfg.key) return;
    if (relayed >= ${"__MAX_RELAY__"}) return;
    relayed += 1;
    up({ kind: clip(data.kind), detail: clip(data.detail), asText: data.asText === true, armed: data.armed === true });
  });
})`
  .replace("__MAX_DETAIL__", String(MAX_DETAIL))
  .replace("__MAX_RELAY__", String(MAX_EVENTS + 100))
  .replace("__SANDBOX__", RUNNER_SANDBOX);

/** 바깥 문서. 언제나 같은 내용이고, 입력은 메시지로만 받는다. */
export const SHELL_DOCUMENT = [
  "<!doctype html>",
  '<html><head><meta charset="utf-8"><title>XSS Playground</title>',
  `<meta http-equiv="Content-Security-Policy" content="${RUNNER_CSP}">`,
  "<style>html,body{height:100%;margin:0;background:#fff}iframe{display:block;width:100%;height:100%;border:0}</style>",
  "</head><body>",
  `<script>${SHELL_SOURCE}();</script>`,
  "</body></html>",
].join("");
