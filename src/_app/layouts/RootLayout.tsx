import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  GOOGLE,
  type Locale,
  LOCALES,
  SITE_URL,
} from "@/shared/config";
import { Analytics } from "../analytics/Analytics";
import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/navigation.css";
import "../styles/embed.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "XSS Playground",
    template: "%s | XSS Playground",
  },
  description:
    "Open XSS testing playground with copyable iframe scenarios for sandbox, CSP, postMessage, phishing UI, and browser behavior checks.",
  applicationName: "XSS Playground",
  authors: [{ name: "Sangmook Kim" }],
  creator: "Sangmook Kim",
  publisher: "Sangmook Kim",
  category: "technology",
  keywords: [
    "XSS",
    "iframe",
    "sandbox",
    "CSP",
    "postMessage",
    "web security",
    "PoC",
  ],
  verification: GOOGLE.searchConsole
    ? { google: GOOGLE.searchConsole }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const EMBED_DETECTION = `
try { if (window.self !== window.top) document.documentElement.classList.add('embed'); }
catch (e) { document.documentElement.classList.add('embed'); }
`;

export const RootLayout = ({ children }: { children: React.ReactNode }) => {
  // middleware 에서 주입한 x-locale 헤더로 SSR 시점부터 html lang 을 정확히 잡는다.
  const requestHeaders = headers();
  const headerLocale = requestHeaders.get("x-locale") as Locale | null;
  const pathname = requestHeaders.get("x-pathname");
  const isEmbed = pathname === "/embed" || pathname?.startsWith("/embed/");
  // 도착 화면 주소의 # 뒤에는 테스트한 사이트 주소가 있어 분석 도구에 넘기지 않는다.
  const isArrival = /^\/[a-z]{2}\/redirected\/?$/.test(pathname ?? "");
  const lang =
    headerLocale && LOCALES.includes(headerLocale)
      ? headerLocale
      : DEFAULT_LOCALE;

  return (
    <html lang={lang}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: EMBED_DETECTION }} />
      </head>
      <body>
        {children}
        {!isEmbed && !isArrival && <Analytics />}
      </body>
    </html>
  );
};
