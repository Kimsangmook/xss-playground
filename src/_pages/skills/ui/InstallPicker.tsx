"use client";

import { type ReactNode, useState } from "react";
import { SegmentedControl } from "@/shared/ui";
import { INSTALL_TOOLS, type TInstallTool } from "../model/files";
import styles from "./Skills.module.css";

interface Props {
  label: string;
  names: Record<TInstallTool, string>;
  panels: Record<TInstallTool, ReactNode>;
}

/**
 * 쓰는 도구를 고르면 그 도구의 설치 방법만 보여 준다. 모든 방법은 서버 HTML에
 * 있고, 한 칸에 겹쳐 두어 도구를 바꿔도 아래 내용이 움직이지 않는다.
 */
export const InstallPicker = ({ label, names, panels }: Props) => {
  const [tool, setTool] = useState<TInstallTool>("claude");

  return (
    <>
      <SegmentedControl
        label={label}
        value={tool}
        onChange={setTool}
        options={INSTALL_TOOLS.map(value => ({ value, label: names[value] }))}
      />
      <div className={styles.panels}>
        {INSTALL_TOOLS.map(value => (
          <div
            key={value}
            className={styles.panel}
            data-active={value === tool}
            data-testid={`install-${value}`}
          >
            {panels[value]}
          </div>
        ))}
      </div>
    </>
  );
};
