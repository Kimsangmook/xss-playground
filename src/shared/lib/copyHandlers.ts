export type TCopyMethod = "button" | "selection";

/**
 * `CodeBlock`에서 복사 단추로 복사한 것과 직접 선택해 복사한 것을 함께 듣는다.
 * 복사한 글은 넘기지 않는다.
 */
export const copyHandlers = (onCopied: (method: TCopyMethod) => void) => ({
  onCopied: () => onCopied("button"),
  onCopy: () => {
    // 선택한 글 없이 누른 Ctrl+C는 복사된 것이 없다.
    if (window.getSelection()?.isCollapsed === false) onCopied("selection");
  },
});
