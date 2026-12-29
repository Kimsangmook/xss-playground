"use client";

import { ALL_CATEGORIES, SCENARIOS } from "@/lib/scenarios";
import { getRedirectedContext } from "@/lib/redirectedContext";
import type { IDictionary, Locale } from "@/i18n/types";
import { LOCALE_LABEL, LOCALES } from "@/i18n/types";

import Link from "next/link";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

interface IProps {
  locale: Locale;
  dict: IDictionary;
}

interface ILanguageLinksProps {
  locale: Locale;
  pathname: string;
}

function LanguageLinks({
  locale,
  pathname,
  search = "",
}: ILanguageLinksProps & { search?: string }) {
  return LOCALES.map(nextLocale => {
    const href =
      pathname.replace(/^\/[a-z]{2}/, `/${nextLocale}`) || `/${nextLocale}`;

    return (
      <Link
        key={nextLocale}
        href={`${href}${search}`}
        lang={nextLocale}
        hrefLang={nextLocale}
        className={
          nextLocale === locale
            ? "site-language-link active"
            : "site-language-link"
        }
        aria-current={nextLocale === locale ? "true" : undefined}
      >
        {LOCALE_LABEL[nextLocale]}
      </Link>
    );
  });
}

function RedirectedLanguageLinks(props: ILanguageLinksProps) {
  const search = useSearchParams();
  const { source, surface } = getRedirectedContext(
    search.getAll("from").length === 1 ? search.get("from") : undefined,
    search.getAll("surface").length === 1 ? search.get("surface") : undefined
  );
  const params = new URLSearchParams();
  if (source) params.set("from", source);
  if (surface) params.set("surface", surface);
  const query = params.toString();

  return <LanguageLinks {...props} search={query ? `?${query}` : ""} />;
}

function SidebarLanguageLinks(props: ILanguageLinksProps) {
  if (props.pathname !== `/${props.locale}/redirected`) {
    return <LanguageLinks {...props} />;
  }

  return (
    <Suspense fallback={<LanguageLinks {...props} />}>
      <RedirectedLanguageLinks {...props} />
    </Suspense>
  );
}

export const LocaleSidebar = ({ locale, dict }: IProps) => {
  const pathname = usePathname();
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const examplesButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const mobileClose = useRef<HTMLButtonElement>(null);
  const linkBase = `/${locale}`;

  const isExactActive = (href: string) => pathname === href;
  const isSectionActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const isExamplesActive = pathname.startsWith(`${linkBase}/scenarios`);

  const navItems = [
    { href: linkBase, label: dict.nav.home, active: isExactActive(linkBase) },
    {
      href: `${linkBase}/learn`,
      label: dict.nav.learn,
      active: isSectionActive(`${linkBase}/learn`),
    },
    {
      href: `${linkBase}/simulator`,
      label: dict.nav.simulator,
      active: isSectionActive(`${linkBase}/simulator`),
    },
    {
      href: `${linkBase}/forum`,
      label: dict.nav.forum,
      active: isSectionActive(`${linkBase}/forum`),
    },
  ];

  const exampleGroups = useMemo(
    () =>
      ALL_CATEGORIES.map(category => ({
        category,
        label: dict.categories[category] ?? category,
        items: SCENARIOS.filter(scenario => scenario.category === category),
      })).filter(group => group.items.length > 0),
    [dict.categories]
  );

  useEffect(() => {
    setExamplesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) mobileClose.current?.focus();
  }, [mobileOpen]);

  function closeExamples() {
    setExamplesOpen(false);
    examplesButton.current?.focus();
  }

  function closeMobile() {
    setMobileOpen(false);
    mobileButton.current?.focus();
  }

  return (
    <nav
      className="site-nav"
      aria-label={dict.nav.primary}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (mobileOpen) closeMobile();
        if (examplesOpen) closeExamples();
      }}
    >
      <div className="site-nav-desktop">
        <div className="site-nav-bar">
          <Link href={linkBase} className="site-brand">
            <span className="site-brand-title">{dict.site.name}</span>
            <span className="site-brand-subtitle">{dict.site.tagline}</span>
          </Link>

          <div className="site-nav-links">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.active ? "site-nav-link active" : "site-nav-link"
                }
                aria-current={item.active ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <button
              ref={examplesButton}
              type="button"
              className={
                isExamplesActive || examplesOpen
                  ? "site-nav-link site-nav-button active"
                  : "site-nav-link site-nav-button"
              }
              aria-expanded={examplesOpen}
              aria-controls={examplesOpen ? "examples-dropdown" : undefined}
              onClick={() => setExamplesOpen(open => !open)}
            >
              {dict.nav.examples}
              <span className="site-nav-caret" aria-hidden="true" />
            </button>
          </div>

          <div
            className="site-language"
            role="group"
            aria-label={dict.nav.languages}
          >
            <SidebarLanguageLinks locale={locale} pathname={pathname} />
          </div>
        </div>

        {examplesOpen && (
          <>
            <button
              type="button"
              className="site-nav-scrim"
              aria-label={dict.nav.closeMenu}
              tabIndex={-1}
              onClick={closeExamples}
            />
            <div id="examples-dropdown" className="examples-dropdown">
              <div className="examples-grid">
                {exampleGroups.map(group => (
                  <div key={group.category} className="examples-column">
                    <h2>{group.label}</h2>
                    <div className="examples-list">
                      {group.items.map(scenario => {
                        const href = `${linkBase}/scenarios/${scenario.slug}`;
                        const title =
                          getScenarioI18n(locale, scenario.slug)?.title ??
                          scenario.title;
                        const active = isExactActive(href);
                        return (
                          <Link
                            key={scenario.slug}
                            href={href}
                            className={
                              active ? "examples-link active" : "examples-link"
                            }
                            aria-current={active ? "page" : undefined}
                          >
                            {title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="site-nav-mobile">
        <Link href={linkBase} className="site-brand">
          <span className="site-brand-title">{dict.site.name}</span>
          <span className="site-brand-subtitle">{dict.site.tagline}</span>
        </Link>
        <button
          ref={mobileButton}
          type="button"
          className="mobile-menu-button"
          aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? "mobile-navigation" : undefined}
          onClick={() => setMobileOpen(open => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileOpen && (
        <>
          <button
            type="button"
            className="mobile-nav-backdrop"
            aria-label={dict.nav.closeMenu}
            tabIndex={-1}
            onClick={closeMobile}
          />
          <aside
            id="mobile-navigation"
            className="mobile-drawer"
            aria-label={dict.nav.primary}
          >
            <div className="mobile-drawer-header">
              <div>
                <strong>{dict.site.name}</strong>
                <p>{dict.site.tagline}</p>
              </div>
              <button
                ref={mobileClose}
                type="button"
                className="mobile-drawer-close"
                aria-label={dict.nav.closeMenu}
                onClick={closeMobile}
              >
                x
              </button>
            </div>

            <div className="mobile-nav-section">
              {navItems.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    item.active ? "mobile-nav-link active" : "mobile-nav-link"
                  }
                  aria-current={item.active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mobile-nav-section">
              <div className="mobile-section-label">{dict.nav.examples}</div>
              {exampleGroups.map(group => (
                <div key={group.category} className="mobile-examples-group">
                  <div className="mobile-examples-title">{group.label}</div>
                  {group.items.map(scenario => {
                    const href = `${linkBase}/scenarios/${scenario.slug}`;
                    const title =
                      getScenarioI18n(locale, scenario.slug)?.title ??
                      scenario.title;
                    const active = isExactActive(href);
                    return (
                      <Link
                        key={scenario.slug}
                        href={href}
                        className={
                          active
                            ? "mobile-example-link active"
                            : "mobile-example-link"
                        }
                        aria-current={active ? "page" : undefined}
                      >
                        {title}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mobile-nav-section">
              <div className="mobile-section-label">{dict.nav.languages}</div>
              <div className="mobile-language-grid">
                <SidebarLanguageLinks locale={locale} pathname={pathname} />
              </div>
            </div>
          </aside>
        </>
      )}
    </nav>
  );
};
