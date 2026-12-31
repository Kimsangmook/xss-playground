import Link from "next/link";
import type { Locale } from "@/shared/config";
import { getScenarioI18n } from "../i18n";
import styles from "./ScenarioLinks.module.css";

interface Props {
  locale: Locale;
  /** 링크 앞에 적는 말 */
  label: string;
  slugs: readonly string[];
  className?: string;
}

/** 글에서 시나리오 상세로 보내는 한 줄. 이름은 시나리오 제목을 쓴다. */
export const ScenarioLinks = ({ locale, label, slugs, className }: Props) => (
  <p className={className ? `${styles.links} ${className}` : styles.links}>
    <span>{label}</span>
    {slugs.map(slug => (
      <Link key={slug} href={`/${locale}/scenarios/${slug}`}>
        {getScenarioI18n(locale, slug)?.title ?? slug}
      </Link>
    ))}
  </p>
);
