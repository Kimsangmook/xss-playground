# Output contexts

The same value is safe in one place and executable in another. Decide the
context from the final HTML or the DOM call, not from the variable name.

## HTML text

`<p>VALUE</p>`

- Safe when `&`, `<`, `>` (and quotes, which most encoders include) are
  entity-encoded, or the value is set with `textContent` or a framework's
  normal text binding.
- Unsafe when the value is written raw, or encoded and later decoded or
  re-parsed.

## Attribute value

`<input value="VALUE">`

- Safe when the attribute is quoted and the encoder escapes that quote
  character.
- Unquoted attributes (`value=VALUE`) are unsafe even with HTML encoding: a
  space starts a new attribute, so `x onfocus=…` needs no special character.
- Encoding does not help in attributes whose value is itself code or a URL:
  `on*`, `href`, `src`, `action`, `formaction`, `srcdoc`, `style`. Judge those
  by the sections below.
- If the attribute _name_ comes from input (spread props, `setAttribute(name, …)`),
  the caller can pick `onclick` or `href`. Require an allowlist of names.

## URL

`<a href="VALUE">`, `<iframe src="VALUE">`, `location = VALUE`, `window.open(VALUE)`

- HTML encoding keeps the value inside the attribute but does not stop
  `javascript:` or `data:` URLs.
- Safe when the scheme is allowlisted after parsing, for example
  `new URL(value, base).protocol` is `http:` or `https:` (add `mailto:` only if
  needed). Relative-only checks must reject `//host` and `\`.
- Weak: blocklists such as `startsWith("javascript:")`. Browsers ignore leading
  whitespace and control characters, tabs and newlines inside the scheme, and
  letter case; HTML entities are decoded before the URL is read.
- `javascript:` in a link needs a click; in `iframe src` or a `location`
  assignment it runs on its own.

## Script block

`<script>var name = "VALUE";</script>`

- HTML encoding is the wrong tool. Entities are not decoded inside `<script>`,
  so the output is garbled, and a backslash can still swallow the closing
  quote.
- A JavaScript string escaper alone is also not enough: `</script>` ends the
  block from inside a string literal.
- Safe pattern: serialize as JSON and escape `<` (as `\u003c`), or put the data
  in a `data-*` attribute or a `<script type="application/json">` block with
  the same escaping, and read it from script.
- Template literals and inline event handlers have their own escaping rules.
  Treat a value interpolated into either as unsafe unless the framework
  documents that case.
- `eval`, `new Function`, and `setTimeout`/`setInterval` with a string argument
  execute whatever reaches them.

## CSS

`<style>.a { color: VALUE }</style>`, `style="VALUE"`

- A raw value in a `<style>` block can close it with `</style>` and add
  markup, which is script execution.
- A value confined to a declaration cannot run script in current browsers, but
  can restyle the page (overlays, hidden content) and load remote resources
  through `url()`.
- Safe when the value is checked against an allowlist of formats (a hex
  colour, a number with a unit) or set through `element.style.setProperty`
  with a fixed property name.

## DOM APIs

| Executes or parses HTML                                             | Treats the value as text                       |
| ------------------------------------------------------------------- | ---------------------------------------------- |
| `innerHTML`, `outerHTML`, `insertAdjacentHTML`                      | `textContent`, `innerText` (as a setter)       |
| `document.write`, `Range.createContextualFragment`                  | `createTextNode`, `append("string")`           |
| `iframe.srcdoc`, `DOMParser` output that is then inserted           | `setAttribute` with a fixed, non-URL attribute |
| jQuery `.html()`, `.append()`, `.before()`, `$("<…>" + value)`      | jQuery `.text()`, `.val()`                     |
| `setAttribute("href" / "src" / "on…", value)`, `location` and `src` | `classList`, `dataset`, `value` on inputs      |

- A `<script>` inserted with `innerHTML` does not run, but event-handler
  attributes in the same string do (`<img onerror>`, `<svg onload>`). "The
  script tag did nothing" is not evidence of safety.
- DOM sources that never reach the server: `location.hash`, `location.search`,
  `document.referrer`, `window.name`, `postMessage` data, and anything read
  back from `localStorage` or `sessionStorage` that a URL or message can write.

## postMessage

Receiver (`addEventListener("message", …)`):

- Must compare `event.origin` to an exact allowlist before using `event.data`.
  `includes`, `startsWith`, `endsWith`, and unanchored regular expressions are
  not origin checks. Check `event.source` too when several frames share the
  origin.
- After the origin check, the data is still input. It becomes XSS only if it
  reaches a sink in this file's other sections (HTML, URL, script).
- A handler with no origin check whose data never reaches a sink or a
  privileged action is a hardening note, not XSS.

Sender: `postMessage(data, "*")` with sensitive data is a disclosure problem.
Report it only if the data is sensitive and the frame can be navigated or
embedded by another origin.

## Sanitizers

- The sanitizer must be the last transform. Any string edit after it
  (`replace`, template insertion, concatenation, a Markdown or emoji pass,
  truncation that can cut an entity or tag) can rebuild what was removed.
- The sanitized result must be inserted in the same way it was sanitized.
  Sanitizing as an HTML fragment and inserting into an attribute, a `<script>`,
  or SVG/MathML is a mismatch.
- Check the configuration. Allowing `style`, `iframe`, `on*`, unknown
  protocols, or custom hooks that re-add attributes weakens the defaults.
- Sanitizing on write (before storing) protects only the renderers that
  existed when the rule was written. Prefer sanitizing where the HTML is
  inserted.
- A hand-written tag or regex filter is not a sanitizer. Report it unless the
  output is also encoded.

## Markdown and rich text

- Check whether the renderer passes raw HTML through and whether it filters
  link and image URL schemes. See
  [frameworks.md](frameworks.md#markdown-and-sanitizer-libraries).
- The usual safe pipeline is: render Markdown, then sanitize the HTML, then
  insert. Sanitizing the Markdown source before rendering does not work.

## Uploaded files

- An SVG or HTML file served from the application's own origin and opened
  directly (or in an `<iframe>`/`<object>`) runs its scripts with that origin's
  session. An SVG shown through `<img>` does not run scripts.
- Safe when user files are served from a separate origin, or with
  `Content-Disposition: attachment`, a server-chosen `Content-Type`, and
  `X-Content-Type-Options: nosniff`.

## Layers that limit damage but do not remove the bug

- **CSP**: a policy with a nonce or hash and no `unsafe-inline` effect stops
  inline scripts, inline handlers, and `javascript:` URLs. The injection is
  still there (markup, forms, and styles can be added). Report it as blocked
  by CSP.
- **`<iframe sandbox>`**: without `allow-scripts` nothing runs. With
  `allow-scripts` and `allow-same-origin` together on same-origin content the
  frame can remove its own sandbox.
- **Trusted Types** (`require-trusted-types-for 'script'`): string assignment
  to DOM sinks throws. Check the policies; a pass-through policy removes the
  protection.
- **HttpOnly cookies**: the script cannot read the cookie but can still act as
  the user.

Sources: [MDN innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML),
[MDN postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage),
[MDN CSP guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP),
[MDN iframe sandbox](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox),
[MDN require-trusted-types-for](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/require-trusted-types-for),
[HTML Standard: restrictions for contents of script elements](https://html.spec.whatwg.org/multipage/scripting.html#restrictions-for-contents-of-script-elements),
[Next.js JSON-LD guide](https://nextjs.org/docs/app/guides/json-ld),
[DOMPurify README](https://github.com/cure53/DOMPurify#readme).
