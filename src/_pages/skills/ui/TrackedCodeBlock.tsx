"use client";

import type { ComponentProps } from "react";
import { trackEvent } from "@/shared/lib";
import { ButtonLink, CodeBlock, Icon } from "@/shared/ui";
import styles from "./Skills.module.css";

interface Props
  extends Omit<
    ComponentProps<typeof CodeBlock>,
    "actions" | "onCopy" | "onCopied"
  > {
  /** GA에 `file_name`으로 남는 이름. 언어가 달라도 같은 값을 준다. */
  trackingName: string;
  download?: { href: string; name: string; label: string };
}

/**
 * 다운로드, 복사 단추, 직접 선택한 복사를 GA에 남기는 코드 상자.
 * 정해 둔 이름만 보내고 선택하거나 복사한 글은 보내지 않는다.
 */
export const TrackedCodeBlock = ({
  trackingName,
  download,
  ...rest
}: Props) => {
  const trackCopy = (method: "button" | "selection") =>
    trackEvent("skill_copy", { file_name: trackingName, method });

  return (
    <CodeBlock
      {...rest}
      onCopied={() => trackCopy("button")}
      onCopy={() => {
        // 선택한 글 없이 누른 Ctrl+C는 복사된 것이 없다.
        if (window.getSelection()?.isCollapsed === false)
          trackCopy("selection");
      }}
      actions={
        download && (
          <ButtonLink
            href={download.href}
            download={download.name}
            variant="quiet"
            size="sm"
            className={styles.download}
            onClick={() =>
              trackEvent("skill_download", {
                file_name: trackingName,
                method: "button",
              })
            }
          >
            <Icon name="download" />
            <span>{download.label}</span>
          </ButtonLink>
        )
      }
    />
  );
};
