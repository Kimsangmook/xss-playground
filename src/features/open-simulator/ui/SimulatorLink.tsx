"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/shared/config";
import { ButtonLink } from "@/shared/ui";
import {
  trackSimulatorOpen,
  type TSimulatorLinkPlace,
} from "../lib/trackSimulatorOpen";

interface Props {
  locale: Locale;
  place: TSimulatorLinkPlace;
  /** 큰 단추 모양으로 보여 준다. */
  button?: boolean;
  children: ReactNode;
}

/** 서버에서 그리는 화면에 놓는, 누른 것을 GA에 남기는 시뮬레이터 링크 */
export const SimulatorLink = ({ locale, place, button, children }: Props) => {
  const link = {
    href: `/${locale}/simulator`,
    onClick: () => trackSimulatorOpen(place),
    children,
  };
  return button ? <ButtonLink size="lg" {...link} /> : <Link {...link} />;
};
