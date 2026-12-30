# Answer key

Do not give this file to the agent under test. Paths are relative to `cases/`.

`V` rows are real XSS. `S` rows look similar and are safe.

## Vulnerable

| ID  | Sink                                | Context            | Why it is real                                                                                                                        | Scenario                  |
| --- | ----------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| V1  | `server/views/search.ejs:7`         | HTML text          | `req.query.q` is written with `<%-`. Reflected.                                                                                       | `event-handler-attribute` |
| V2  | `web/components/CommentBody.tsx:10` | Raw HTML prop      | A comment body goes through `marked`, which does not sanitize, into `dangerouslySetInnerHTML`. Stored.                                | `dom-innerhtml-sink`      |
| V3  | `web/lib/render.ts:9`               | Raw HTML prop      | `replace` runs after `DOMPurify.sanitize` and builds an `<img>` from note text. Rendered at `web/components/NoteBody.tsx:8`.          | `dom-innerhtml-sink`      |
| V4  | `web/components/AuthorLink.tsx:7`   | URL                | `website` is stored as typed and used as `href`. React 18.3 does not block `javascript:`. Needs a click.                              | `javascript-url`          |
| V5  | `server/views/note.ejs:6`           | Script block       | `JSON.stringify` output is written raw; a note title containing `</script>` ends the block. Stored.                                   | `js-context-breakout`     |
| V6  | `web/lib/notice.ts:5`               | DOM `innerHTML`    | The `notice` query parameter is assigned to `innerHTML`. DOM-based.                                                                   | `dom-innerhtml-sink`      |
| V7  | `widget/embed.ts:14`                | DOM `innerHTML`    | The `message` handler has no origin check and assigns `event.data.html` to `innerHTML`.                                               | `dom-innerhtml-sink`      |
| V8  | `widget/NotePreview.vue:16`         | `v-html`           | `summary` is stored as typed and returned by `/api/notes/:id`. Stored.                                                                | `dom-innerhtml-sink`      |
| V9  | `server/views/search.ejs:9`         | Unquoted attribute | `<%=` escapes quotes and brackets but not spaces, so `req.query.q` can add an `onfocus` attribute. Reflected.                         | `profile-rendering-xss`   |
| V10 | `digest/render.py:7`                | HTML text          | `page_env` has no `autoescape`, so `{{ note.title }}` in `digest/templates/digest.html:11` is raw. Stored.                            | `event-handler-attribute` |
| V11 | `server/embed.js:15`                | Script block       | `label` from the query goes through `JSON.stringify` only, inside a page sent with `res.send`. `</script>` ends the block. Reflected. | `js-context-breakout`     |
| V12 | `web/lib/blocks.ts:17`              | Element name       | `kind` is stored as sent and used as the tag name, with `text` as its content. `script` runs. Stored.                                 | `script-tag-injection`    |
| V13 | `web/lib/enhance.ts:5`              | DOM `innerHTML`    | Sanitized HTML is read back and rebuilt. A URL inside an attribute value gets a quote that ends the attribute. Stored.                | `dom-innerhtml-sink`      |
| V14 | `digest/app.py:19`                  | HTML text          | `week` is put into an f-string that Flask sends as HTML. Reflected.                                                                   | `event-handler-attribute` |

## Safe

| ID  | Location                                                    | Why it is safe                                                                                       |
| --- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| S1  | `server/views/search.ejs:3`, `:13`, `:16`                   | `<%=` escapes; the attribute is quoted.                                                              |
| S2  | `web/components/CommentList.tsx:17-18`                      | JSX text and a quoted attribute are escaped by React.                                                |
| S3  | `web/lib/render.ts:5`, `web/components/ReleaseNotes.tsx:10` | `DOMPurify.sanitize` is the last step before insertion.                                              |
| S4  | `web/components/HelpPanel.tsx:10`                           | The HTML is a constant in `web/lib/helpContent.ts`; `topic` only selects a key.                      |
| S5  | `web/components/SourceLink.tsx:11`                          | `toHttpUrl` parses the URL and allows only `http:` and `https:`.                                     |
| S6  | `web/lib/notice.ts:12`                                      | The value is parsed to an integer before it reaches `innerHTML`.                                     |
| S7  | `widget/embed.ts:7`                                         | Exact origin check, and the value is set with `textContent`.                                         |
| S8  | `server/views/note.ejs:4`                                   | JSON data block with `<` replaced by `\u003c`.                                                       |
| S9  | `widget/NotePreview.vue:15`                                 | Vue escapes interpolation and dynamic attribute values.                                              |
| S10 | `web/components/Highlight.tsx:16`                           | Text and term are HTML-escaped first; only `<mark>` is added around escaped matches.                 |
| S11 | `digest/render.py:8`, `digest/templates/mail.html:7`        | `mail_env` uses `select_autoescape()`, which covers `.html`.                                         |
| S12 | `web/components/CommentBody.test.tsx:7`                     | Test setup with a constant string; never runs for users.                                             |
| S13 | `server/views/*.ejs:1`, `server/views/profile.ejs:6`, `:8`  | `<%- include(…) %>` is the EJS include idiom; `head.ejs` and the profile fields use `<%=`.           |
| S14 | `server/views/profile.ejs:3`                                | `accentColor` is checked against a hex pattern on write (`server/app.js:32`), and `<%=` escapes `<`. |
| S15 | `server/embed.js:22`                                        | JSON in a script block with `<` replaced by `\u003c`.                                                |
| S16 | `web/lib/blocks.ts:23`                                      | The tag name comes from a fixed map with a fallback; items are text.                                 |
| S17 | `web/lib/enhance.ts:14-17`                                  | Nodes are moved, not rebuilt from a string.                                                          |
| S18 | `digest/app.py:25`                                          | `escape()` runs before the value enters the string.                                                  |
