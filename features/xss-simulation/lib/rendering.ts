import type { FilterMode, RenderContext } from "../model/types";

export const makeRank = (value: number) =>
  `m:${value.toString(36).padStart(6, "0")}`;

export const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const applyFilter = (input: string, mode: FilterMode) => {
  if (mode === "escapeHtml") return escapeHtml(input);
  if (mode === "stripScript") return input.replace(/<\/?script[^>]*>/gi, "");
  if (mode === "stripParens") return input.replace(/[()]/g, "");
  return input;
};

export const renderHtml = (
  input: string,
  context: RenderContext,
  filter: FilterMode
) => {
  const value = applyFilter(input, filter);
  if (context === "input") return `<input type="name" value="${value}">`;
  if (context === "textarea") return `<textarea>${value}</textarea>`;
  if (context === "script") {
    return `<script>\n  window.profile = ${value}\n</script>`;
  }
  return `<div class="comment">${value}</div>`;
};

export const buildRenderCode = (context: RenderContext, filter: FilterMode) => {
  const filterLine =
    filter === "escapeHtml"
      ? "  input = escapeHtml(input)"
      : filter === "stripScript"
      ? "  input = input.replace(/<\\/?script[^>]*>/gi, '')"
      : filter === "stripParens"
      ? "  input = input.replace(/[()]/g, '')"
      : "  // no output encoding";

  const returnLine =
    context === "input"
      ? "  return '<input type=\"name\" value=\"' + input + '\">'"
      : context === "textarea"
      ? "  return '<textarea>' + input + '</textarea>'"
      : context === "script"
      ? "  return '<script>window.profile = ' + input + '</script>'"
      : "  return '<div class=\"comment\">' + input + '</div>'";

  return `function render(input) {\n${filterLine}\n${returnLine}\n}`;
};
