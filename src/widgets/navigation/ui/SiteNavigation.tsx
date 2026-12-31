"use client";

import Link from "next/link";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ALL_CATEGORIES,
  getRedirectedContext,
  getScenarioI18n,
  parseArrivalHash,
  SCENARIOS,
} from "@/entities/scenario";
import { trackSimulatorOpen } from "@/features/open-simulator";
import {
  type Locale,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_LABEL,
  LOCALES,
} from "@/shared/config";
import type { IDictionary } from "@/shared/i18n";
import { Icon, Kbd } from "@/shared/ui";
import { SEARCH_I18N } from "../i18n";
import { ScenarioSearch } from "./ScenarioSearch";

interface IProps {
  locale: Locale;
  dict: IDictionary;
}

interface INavItem {
  href: string;
  label: string;
  active: boolean;
  /** 링크를 눌렀을 때 GA에 남길 것이 있으면 준다. */
  onOpen?: () => void;
}

interface ILanguageLinksProps {
  locale: Locale;
  pathname: string;
}

/** 고른 언어를 기억해 둔다. 미들웨어가 이 값과 주소의 언어를 맞춘다. */
const rememberLocale = (locale: Locale) => {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=${LOCALE_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
};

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
        // 미리 받아 두면 고르기 전의 언어로 보내진 결과가 남는다.
        prefetch={false}
        onClick={() => rememberLocale(nextLocale)}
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
  const [hash, setHash] = useState("");

  // 언어를 바꿔도 실행 위치와 결과가 남도록, 확인한 값만 이어 붙인다.
  useEffect(() => {
    const { place, result } = parseArrivalHash(window.location.hash);
    const values = new URLSearchParams();
    if (place.kind === "site") values.set("at", place.origin);
    if (place.kind === "opaque") values.set("at", "null");
    if (result) values.set("result", result);
    setHash(values.size > 0 ? `#${values}` : "");
  }, []);

  return (
    <LanguageLinks {...props} search={`${query ? `?${query}` : ""}${hash}`} />
  );
}

function NavigationLanguageLinks(props: ILanguageLinksProps) {
  if (props.pathname !== `/${props.locale}/redirected`) {
    return <LanguageLinks {...props} />;
  }

  return (
    <Suspense fallback={<LanguageLinks {...props} />}>
      <RedirectedLanguageLinks {...props} />
    </Suspense>
  );
}

export const SiteNavigation = ({ locale, dict }: IProps) => {
  const pathname = usePathname();
  const [examplesOpen, setExamplesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const examplesButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const mobileClose = useRef<HTMLButtonElement>(null);
  const linkBase = `/${locale}`;

  const isExactActive = (href: string) => pathname === href;
  const isSectionActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const isExamplesActive = pathname.startsWith(`${linkBase}/scenarios`);

  const navItems: INavItem[] = [
    { href: linkBase, label: dict.nav.home, active: isExactActive(linkBase) },
    {
      href: `${linkBase}/check`,
      label: dict.nav.check,
      active: isSectionActive(`${linkBase}/check`),
    },
    {
      href: `${linkBase}/defense`,
      label: dict.nav.defense,
      active: isSectionActive(`${linkBase}/defense`),
    },
    {
      href: `${linkBase}/learn`,
      label: dict.nav.learn,
      active: isSectionActive(`${linkBase}/learn`),
    },
    {
      href: `${linkBase}/simulator`,
      label: dict.nav.simulator,
      active: isSectionActive(`${linkBase}/simulator`),
      onOpen: () => trackSimulatorOpen("navigation"),
    },
    {
      href: `${linkBase}/skills`,
      label: dict.nav.skills,
      active: isSectionActive(`${linkBase}/skills`),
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
    setSearchOpen(false);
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
                className={[
                  "site-nav-link",
                  item.active && "active",
                  item.href === linkBase && "site-nav-home",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={item.active ? "page" : undefined}
                onClick={item.onOpen}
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

          <button
            type="button"
            className="site-search-button"
            aria-keyshortcuts="/"
            onClick={openSearch}
          >
            <Icon name="search" />
            <span>{SEARCH_I18N[locale].open}</span>
            <Kbd>/</Kbd>
          </button>

          <div
            className="site-language"
            role="group"
            aria-label={dict.nav.languages}
          >
            <NavigationLanguageLinks locale={locale} pathname={pathname} />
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
                          scenario.slug;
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
          className="mobile-search-button"
          aria-label={SEARCH_I18N[locale].open}
          onClick={openSearch}
        >
          <Icon name="search" size={18} />
        </button>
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
                <span aria-hidden="true">×</span>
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
                  onClick={() => {
                    item.onOpen?.();
                    setMobileOpen(false);
                  }}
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
                      scenario.slug;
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
                <NavigationLanguageLinks locale={locale} pathname={pathname} />
              </div>
            </div>
          </aside>
        </>
      )}

      <ScenarioSearch
        locale={locale}
        dict={dict}
        open={searchOpen}
        onOpen={openSearch}
        onClose={closeSearch}
      />
    </nav>
  );
};
