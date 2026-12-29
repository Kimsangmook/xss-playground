import Link from "next/link";
import { type Locale, SOCIAL } from "@/shared/config";
import styles from "./SiteFooter.module.css";

const PRIVACY: Record<Locale, string> = {
  ko: "개인정보 안내",
  en: "Privacy",
  ja: "プライバシー",
  zh: "隐私说明",
};

interface Props {
  locale: Locale;
}

export const SiteFooter = ({ locale }: Props) => (
  <footer className={`site-footer ${styles.root}`}>
    <Link href={`/${locale}/privacy`}>{PRIVACY[locale]}</Link>
    <a href={SOCIAL.githubRepo} target="_blank" rel="noopener noreferrer">
      GitHub
    </a>
  </footer>
);
