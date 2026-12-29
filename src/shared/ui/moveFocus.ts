import type { KeyboardEvent } from "react";

/**
 * 묶음 안의 단추를 화살표, Home, End로 옮겨 다닌다.
 * 옮겨 간 단추를 돌려주고, 옮길 곳이 없으면 null을 준다.
 */
export const moveFocus = (
  event: KeyboardEvent<HTMLElement>
): HTMLButtonElement | null => {
  const step = {
    ArrowRight: 1,
    ArrowDown: 1,
    ArrowLeft: -1,
    ArrowUp: -1,
    Home: 0,
    End: 0,
  }[event.key];
  if (step === undefined) return null;

  const buttons = [
    ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
      "button:not(:disabled)"
    ),
  ];
  const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
  if (current < 0) return null;

  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
      ? buttons.length - 1
      : (current + step + buttons.length) % buttons.length;
  event.preventDefault();
  buttons[next].focus();
  return buttons[next];
};
