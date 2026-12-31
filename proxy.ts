import { NextRequest, NextResponse } from "next/server";
import {
  createContentSecurityPolicy,
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALES,
} from "@/shared/config";

const LOCALE_RE = new RegExp(`^/(${LOCALES.join("|")})(/|$)`);

const detectLocaleFromAcceptLanguage = (req: NextRequest): Locale => {
  const accept = req.headers.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const tag = part.split(";")[0].trim().toLowerCase().slice(0, 2);
    if (LOCALES.includes(tag as Locale)) return tag as Locale;
  }
  return DEFAULT_LOCALE;
};

const extractLocaleFromPath = (pathname: string): Locale | null => {
  const m = pathname.match(/^\/([a-z]{2})(?:\/|$)/i);
  if (!m) return null;
  const candidate = m[1].toLowerCase() as Locale;
  return LOCALES.includes(candidate) ? candidate : null;
};

const getSavedLocale = (req: NextRequest): Locale | null => {
  const value = req.cookies.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : null;
};

/**
 * 주소창이나 링크로 문서를 여는 요청인지. Next가 화면을 바꾸거나 링크를 미리 받는
 * 요청은 fetch라서 여기에 해당하지 않는다.
 */
const isDocumentNavigation = (req: NextRequest): boolean =>
  req.headers.get("sec-fetch-mode") === "navigate";

/** 우리 사이트의 어느 언어 화면에서 넘어왔는지. 다른 사이트에서 왔으면 null. */
const getRefererLocale = (req: NextRequest): Locale | null => {
  const referer = req.headers.get("referer");
  if (!referer) return null;
  try {
    const url = new URL(referer);
    if (url.host !== req.headers.get("host")) return null;
    return extractLocaleFromPath(url.pathname);
  } catch {
    return null;
  }
};

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/embed" || pathname.startsWith("/embed/")) {
    const requestedLocale = req.nextUrl.searchParams.get(
      "lang"
    ) as Locale | null;
    const locale =
      requestedLocale && LOCALES.includes(requestedLocale)
        ? requestedLocale
        : detectLocaleFromAcceptLanguage(req);
    const reqHeaders = new Headers(req.headers);
    reqHeaders.set("x-pathname", pathname);
    reqHeaders.set("x-locale", locale);
    return NextResponse.next({ request: { headers: reqHeaders } });
  }

  // locale prefix 가 이미 있는 경우 → 헤더만 주입해서 통과
  if (LOCALE_RE.test(pathname)) {
    const locale = extractLocaleFromPath(pathname) ?? DEFAULT_LOCALE;
    const savedLocale = getSavedLocale(req);
    const reqHeaders = new Headers(req.headers);
    reqHeaders.set("x-pathname", pathname);
    reqHeaders.set("x-locale", locale);

    // Next는 요청에 실린 정책에서 nonce를 찾아 자기 스크립트에 붙인다.
    const nonce = btoa(crypto.randomUUID());
    const policy = createContentSecurityPolicy(
      nonce,
      process.env.NODE_ENV === "development"
    );
    reqHeaders.set("x-nonce", nonce);
    reqHeaders.set("Content-Security-Policy", policy);
    const pass = () => {
      const res = NextResponse.next({ request: { headers: reqHeaders } });
      res.headers.set("Content-Security-Policy", policy);
      return res;
    };

    if (!savedLocale || savedLocale === locale) return pass();

    // 사이트 안의 다른 언어 화면에서 넘어왔다면 언어 전환 링크를 누른 것이다.
    // 새 탭으로 열거나 스크립트가 꺼져 있어도 고른 언어를 기억한다.
    // 미리 받는 요청이 쿠키를 바꾸지 않도록 문서를 여는 요청에서만 본다.
    const refererLocale = isDocumentNavigation(req)
      ? getRefererLocale(req)
      : null;
    if (refererLocale && refererLocale !== locale) {
      const res = pass();
      res.cookies.set(LOCALE_COOKIE, locale, {
        path: "/",
        maxAge: LOCALE_COOKIE_MAX_AGE,
        sameSite: "lax",
        secure: req.nextUrl.protocol === "https:",
      });
      return res;
    }

    // 고른 언어와 주소의 언어가 다르면 고른 언어의 같은 화면으로 보낸다.
    const url = req.nextUrl.clone();
    url.pathname = pathname.replace(LOCALE_RE, `/${savedLocale}$2`);
    return NextResponse.redirect(url);
  }

  // locale prefix 가 없으면 redirect. 고른 언어가 있으면 그 언어로 보낸다.
  const locale = getSavedLocale(req) ?? detectLocaleFromAcceptLanguage(req);
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next|api|favicon\\.ico|robots\\.txt|sitemap\\.xml|ads\\.txt|.*\\..*).*)",
  ],
};
