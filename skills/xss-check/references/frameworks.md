# Frameworks and libraries

What each one escapes by default, and the escape hatches to search for. Facts
were checked against the linked official pages on 2026-12-29. Defaults change
between versions: when a verdict depends on one, read the version in the
project's lockfile and confirm against its documentation.

Default escaping covers HTML text and quoted attributes only. In every
framework below, a user-controlled URL, a value inside `<script>` or `<style>`,
and a user-controlled template are separate questions (see
[output-contexts.md](output-contexts.md)).

## Client frameworks

| Framework | Escaped by default                                             | Escape hatches to search for                                                      |
| --------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| React     | Values embedded in JSX                                         | `dangerouslySetInnerHTML`, `ref.current.innerHTML`, user URLs in `href`/`src`     |
| Vue       | Template and render-function content, dynamic attribute values | `v-html`, `innerHTML` in render functions, `:href`, `:style`, user-built template |
| Angular   | Interpolation; `[innerHTML]` and URL bindings are sanitized    | `bypassSecurityTrust*`, `ElementRef.nativeElement`, direct `document` calls       |
| Svelte    | `{expression}` in text                                         | `{@html …}`                                                                       |

- **React**: `javascript:` URLs in `href` and `src` only log a warning from
  16.9 and are an error from 19. `data:` and other schemes are not covered, so
  an allowlist is still needed. JSON written into a `<script>` through
  `dangerouslySetInnerHTML` needs `<` replaced with `\u003c`; `JSON.stringify`
  alone does not do it.
  ([common components](https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html),
  [JSX escaping](https://legacy.reactjs.org/docs/introducing-jsx.html#jsx-prevents-injection-attacks),
  [React 19 upgrade guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide),
  [Next.js JSON-LD](https://nextjs.org/docs/app/guides/json-ld))
- **Vue**: Vue does not check URL schemes in `:href`. Bind `:style` with object
  syntax and fixed property names. Never build a component template from
  untrusted content; that is code execution, not HTML injection.
  ([security guide](https://vuejs.org/guide/best-practices/security))
- **Angular**: `[innerHTML]` is sanitized (script elements are removed), so it
  is not a finding by itself. A `bypassSecurityTrustHtml`, `…Script`, `…Style`,
  `…Url`, or `…ResourceUrl` call on input is. Built-in DOM APIs are not
  protected unless Trusted Types is enforced.
  ([security guide](https://angular.dev/best-practices/security))
- **Svelte**: ([basic markup](https://svelte.dev/docs/svelte/basic-markup),
  [`{@html}`](https://svelte.dev/docs/svelte/@html))

## Server templates

| Engine             | Escaped                           | Raw output to search for                               |
| ------------------ | --------------------------------- | ------------------------------------------------------ |
| Rails ERB          | `<%= %>`                          | `raw`, `.html_safe`, `<%==`                            |
| Django             | `{{ }}` (autoescape on)           | `\|safe`, `mark_safe`, `{% autoescape off %}`          |
| Jinja2 without app | Nothing unless autoescape is set  | Check `Environment(autoescape=…)` first                |
| Flask (Jinja2)     | `{{ }}` in `.html/.htm/.xml/.svg` | `\|safe`, `Markup(…)`, templates with other extensions |
| Laravel Blade      | `{{ }}`                           | `{!! !!}`, `HtmlString`                                |
| EJS                | `<%= %>`                          | `<%- %>`                                               |
| Handlebars         | `{{ }}`                           | `{{{ }}}`, `SafeString`                                |
| Pug                | `=`, `#{}`                        | `!=`, `!{}`                                            |
| ASP.NET Razor      | `@value`                          | `Html.Raw`, `HtmlString`                               |
| Thymeleaf          | `th:text`, `[[…]]`                | `th:utext`, `[(…)]`                                    |

- **Rails**: `html_safe` escapes nothing; it only marks the string as trusted.
  `sanitize` with an explicit tag and attribute list is the allowlist helper.
  ([Output Safety](https://guides.rubyonrails.org/active_support_core_extensions.html#output-safety),
  [`raw`](https://api.rubyonrails.org/classes/ActionView/Helpers/OutputSafetyHelper.html),
  [security guide](https://guides.rubyonrails.org/security.html))
- **Django**: autoescape covers `<`, `>`, `'`, `"`, `&`, so unquoted
  attributes stay injectable. `escapejs` does not make a value safe in
  template literals; pass data with `json_script`. Build HTML in Python with
  `format_html`, not string formatting plus `mark_safe`.
  ([templates](https://docs.djangoproject.com/en/stable/ref/templates/language/#automatic-html-escaping),
  [built-in filters](https://docs.djangoproject.com/en/stable/ref/templates/builtins/),
  [security](https://docs.djangoproject.com/en/stable/topics/security/#cross-site-scripting-xss-protection))
- **Jinja2 / Flask**: plain Jinja2 does not autoescape unless configured.
  Flask turns it on for `render_template()` with `.html`, `.htm`, `.xml`,
  `.xhtml`, `.svg`, and for `render_template_string()`. `|tojson` output is
  meant for `<script>` blocks; in a double-quoted attribute it needs single
  quotes or `|forceescape`.
  ([Jinja API](https://jinja.palletsprojects.com/en/stable/api/#autoescaping),
  [Flask templating](https://flask.palletsprojects.com/en/stable/templating/),
  [`tojson`](https://jinja.palletsprojects.com/en/stable/templates/#jinja-filters.tojson))
- **Blade**: `{{ }}` goes through `htmlspecialchars`. Use `Js::from` to pass
  data to JavaScript. ([Blade](https://laravel.com/docs/blade#displaying-data))
- **EJS**: ([tags](https://github.com/mde/ejs#tags))
- **Handlebars**: does not escape for JavaScript strings; a helper that
  returns `SafeString` must escape its own arguments.
  ([HTML escaping](https://handlebarsjs.com/guide/#html-escaping))
- **Pug**: ([code](https://pugjs.org/language/code.html),
  [interpolation](https://pugjs.org/language/interpolation.html))
- **Razor**: do not write untrusted values into JavaScript with `@`; put them
  in a `data-*` attribute and read them from script.
  ([prevent XSS](https://learn.microsoft.com/en-us/aspnet/core/security/cross-site-scripting))
- **Thymeleaf**:
  ([using Thymeleaf](https://www.thymeleaf.org/doc/tutorials/3.1/usingthymeleaf.html#unescaped-text))

## Markdown and sanitizer libraries

- **DOMPurify**: allows HTML, SVG, and MathML by default. Editing the string
  after `sanitize()` can undo it, and so can a library that rewrites the HTML
  on insertion. On the server, old jsdom versions are known to be unsafe.
  `RETURN_TRUSTED_TYPE` returns `TrustedHTML` where supported.
  ([README](https://github.com/cure53/DOMPurify#readme))
- **marked**: does not sanitize its output. Sanitize the rendered HTML.
  ([docs](https://marked.js.org/))
- **markdown-it**: described as safe by default. Check whether the project
  enabled the `html` option or replaced link validation.
  ([README](https://github.com/markdown-it/markdown-it#readme))
- **react-markdown**: secure by default; the default URL transform allows
  `http`, `https`, `irc`, `ircs`, `mailto`, `xmpp`, and relative URLs. A custom
  `urlTransform`, or `rehype-raw` without `rehype-sanitize`, removes that.
  ([README](https://github.com/remarkjs/react-markdown#security))
- **jQuery**: any method that accepts an HTML string can execute code
  (`.html()`, `.append()`, `$(html)`). `jQuery.parseHTML` skips `<script>` by
  default but event-handler attributes still run.
  ([`.html()`](https://api.jquery.com/html/),
  [`jQuery.parseHTML`](https://api.jquery.com/jQuery.parseHTML/))
- **`Element.setHTML()`** (HTML Sanitizer API): sanitizes on insertion, but is
  not available in all major browsers yet. Check for a fallback path.
  ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/setHTML))

## Search pattern for server-side escape hatches

```
html_safe|\braw\(|<%==|<%-|\|\s*safe\b|mark_safe|autoescape|Markup\(|\{!!|\{\{\{|SafeString|!\{|Html\.Raw|HtmlString|th:utext|\[\(|bypassSecurityTrust
```
