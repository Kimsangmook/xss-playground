export type HelpTopic = "formatting" | "sharing";

export const HELP_HTML: Record<HelpTopic, string> = {
  formatting:
    "<p>Use <code>**bold**</code> and <code>_italic_</code>. Add an image with <code>{{image:URL}}</code>.</p>",
  sharing:
    "<p>Anyone in your team can open a note. Use <strong>Copy link</strong> to share it.</p>",
};
