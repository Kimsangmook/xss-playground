import type { SVGAttributes } from "react";

const PATHS = {
  copy: "M5.5 5.5V3.75A1.25 1.25 0 0 1 6.75 2.5h5.5a1.25 1.25 0 0 1 1.25 1.25v5.5a1.25 1.25 0 0 1-1.25 1.25H10.5M3.75 5.5h5.5a1.25 1.25 0 0 1 1.25 1.25v5.5a1.25 1.25 0 0 1-1.25 1.25h-5.5a1.25 1.25 0 0 1-1.25-1.25v-5.5A1.25 1.25 0 0 1 3.75 5.5Z",
  check: "m3 8.5 3.2 3.2L13 4.8",
  close: "m4 4 8 8m0-8-8 8",
  search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10Zm3.6-1.4L14 14",
  chevron: "m4 6 4 4 4-4",
  download: "M8 2.5v8m0 0L4.75 7.25M8 10.5l3.25-3.25M3 13.5h10",
} as const;

interface Props extends SVGAttributes<SVGSVGElement> {
  name: keyof typeof PATHS;
  size?: number;
}

/** 글자 옆에 놓는 선 아이콘. 뜻은 옆의 글자나 aria-label이 전한다. */
export const Icon = ({ name, size = 16, ...rest }: Props) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d={PATHS[name]} />
  </svg>
);
