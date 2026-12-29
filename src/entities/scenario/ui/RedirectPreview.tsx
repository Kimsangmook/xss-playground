import type { Locale } from "@/shared/config";
import { Card } from "@/shared/ui";

const TEXT = {
  ko: {
    heading: "내부 리다이렉트 미리보기",
    destination: "예상 도착 경로",
  },
  en: {
    heading: "Internal redirect preview",
    destination: "Simulated destination",
  },
  ja: {
    heading: "内部リダイレクトのプレビュー",
    destination: "シミュレーションの移動先",
  },
  zh: {
    heading: "站内重定向预览",
    destination: "模拟目标路径",
  },
} as const;

export const RedirectPreview = ({
  locale,
  target,
}: {
  locale: Locale;
  target: string;
}) => {
  const t = TEXT[locale];
  return (
    <Card compact aria-live="polite">
      <strong>{t.heading}</strong>
      <div className="kv">
        <div className="k">{t.destination}</div>
        <code>{target}</code>
      </div>
    </Card>
  );
};
