import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, LOCALES } from "@/shared/config";
import { getDictionary } from "@/shared/i18n";
import { createLocaleBaseMetadata } from "@/shared/seo";
import { SiteFooter } from "@/widgets/footer";
import { SiteNavigation } from "@/widgets/navigation";

export const generateLocaleParams = () => LOCALES.map(locale => ({ locale }));

interface ILayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export const generateLocaleMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return createLocaleBaseMetadata(locale);
};

export const LocaleLayout = async ({ children, params }: ILayoutProps) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        {dict.nav.skipToContent}
      </a>
      <SiteNavigation locale={locale} dict={dict} />
      <main id="main" className="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
};
