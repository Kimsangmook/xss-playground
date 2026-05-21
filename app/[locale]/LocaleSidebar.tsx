"use client";

import { ALL_CATEGORIES, SCENARIOS } from "@/lib/scenarios";
import type { IDictionary, Locale } from "@/i18n/types";
import { LOCALE_LABEL, LOCALES } from "@/i18n/types";

import Link from "next/link";
import { getScenarioI18n } from "@/app/[locale]/scenarios/i18nRegistry";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";

interface IProps {
  locale: Locale;
  dict: IDictionary;
}

export const LocaleSidebar = ({ locale, dict }: IProps) => {
  const pathname = usePathname();
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const linkBase = `/${locale}`;

  const isExactActive = (href: string) => pathname === href;
  const isSectionActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const isExamplesActive = pathname.startsWith(`${linkBase}/scenarios`);

  const navItems = [
    { href: linkBase, label: dict.nav.home, active: isExactActive(linkBase) },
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

  const getLocalizedHref = (nextLocale: Locale) =>
    pathname.replace(/^\/[a-z]{2}/, `/${nextLocale}`) || `/${nextLocale}`;

  useEffect(() => {
    setExamplesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav className="site-nav" aria-label="Primary">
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
              type="button"
              className={
                isExamplesActive || examplesOpen
                  ? "site-nav-link site-nav-button active"
                  : "site-nav-link site-nav-button"
              }
              aria-expanded={examplesOpen}
              aria-controls="examples-dropdown"
              onClick={() => setExamplesOpen(open => !open)}
            >
              {dict.nav.examples}
              <span className="site-nav-caret" aria-hidden="true" />
            </button>
          </div>

          <div className="site-language" aria-label="Language">
            {LOCALES.map(nextLocale => (
              <Link
                key={nextLocale}
                href={getLocalizedHref(nextLocale)}
                className={
                  nextLocale === locale
                    ? "site-language-link active"
                    : "site-language-link"
                }
                aria-current={nextLocale === locale ? "true" : undefined}
              >
                {LOCALE_LABEL[nextLocale]}
              </Link>
            ))}
          </div>
        </div>

        {examplesOpen && (
          <>
            <button
              type="button"
              className="site-nav-scrim"
              aria-label={dict.nav.closeMenu}
              onClick={() => setExamplesOpen(false)}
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
          type="button"
          className="mobile-menu-button"
          aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          aria-expanded={mobileOpen}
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
            onClick={() => setMobileOpen(false)}
          />
          <aside className="mobile-drawer" aria-label="Mobile navigation">
            <div className="mobile-drawer-header">
              <div>
                <strong>{dict.site.name}</strong>
                <p>{dict.site.tagline}</p>
              </div>
              <button
                type="button"
                className="mobile-drawer-close"
                aria-label={dict.nav.closeMenu}
                onClick={() => setMobileOpen(false)}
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
              <div className="mobile-section-label">Language</div>
              <div className="mobile-language-grid">
                {LOCALES.map(nextLocale => (
                  <Link
                    key={nextLocale}
                    href={getLocalizedHref(nextLocale)}
                    className={
                      nextLocale === locale
                        ? "site-language-link active"
                        : "site-language-link"
                    }
                    aria-current={nextLocale === locale ? "true" : undefined}
                  >
                    {LOCALE_LABEL[nextLocale]}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </>
      )}
    </nav>
  );
};
