import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const isDev = process.env.NODE_ENV === "development";

  const { pathname } = request.nextUrl;

  // Sanitize nested or duplicated /web and locale segments (e.g. /web/en/web/en/...)
  const segments = pathname.split('/').filter(Boolean);
  const knownLocales = routing.locales as readonly string[];
  const hasWebSegment = segments.includes('web');
  const matchedLocales = segments.filter((s) => knownLocales.includes(s));
  const hasDuplicateLocales = matchedLocales.length > 1;

  if (hasWebSegment || hasDuplicateLocales) {
    const locale = matchedLocales[0] || routing.defaultLocale;
    const nonContentSegments = new Set([...knownLocales, 'web']);
    const rest = segments.filter((s) => !nonContentSegments.has(s)).join('/');
    const cleaned = `/${locale}${rest ? `/${rest}` : ''}`;
    if (cleaned !== pathname) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = cleaned;
      return NextResponse.redirect(redirectUrl, 308);
    }
  }

  const nonce = crypto.randomUUID().replace(/-/g, "");

  const effectiveBasePath =
    process.env.NEXT_PUBLIC_BASE_PATH || (hasWebSegment || pathname.startsWith('/web') ? "/web" : "");
  const cspReportUri = `${effectiveBasePath}/api/csp-report`;

  const cspDirectives = [
    "default-src 'self'",
    isDev
      ? "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.tailwindcss.com"
      : `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://cdn.tailwindcss.com`,
    "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://fonts.googleapis.com",
    "font-src 'self' data: https://cdnjs.cloudflare.com https://fonts.gstatic.com",
    "img-src 'self' blob: data: https://raw.githubusercontent.com https://github.com https://user-images.githubusercontent.com https://avatars.githubusercontent.com https://lh3.googleusercontent.com https://ultimatehealth.blog https://uhsocial.in https://picsum.photos https://images.pexels.com https://encrypted-tbn0.gstatic.com https://images.unsplash.com",
    "media-src 'self' blob: data: https://ultimatehealth.blog https://uhsocial.in https://www.soundhelix.com",
    "connect-src 'self' https://ultimatehealth.blog https://uhsocial.in https://api.github.com" + (isDev ? " http: ws:" : ""),
    "object-src 'none'",
    "base-uri 'self'",
    "frame-ancestors 'none'",
    `report-uri ${cspReportUri}`,
  ];

  if (!isDev) {
    cspDirectives.push("upgrade-insecure-requests");
  }

  const csp = cspDirectives.join("; ");

  request.headers.set("x-nonce", nonce);
  request.headers.set("Content-Security-Policy", csp);

  const response = intlMiddleware(request);
  applySecurityHeaders(response, csp, nonce);
  return response;
}

function applySecurityHeaders(
  response: NextResponse,
  csp: string,
  nonce: string
) {
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("x-nonce", nonce);
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), autoplay=(self), fullscreen=(self), payment=(), usb=(), gyroscope=(), magnetometer=()"
  );
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Resource-Policy", "same-origin");
}

export const config = {
  matcher: [
    '/',
    '/(en|hi|bn|ta|or|de|es|fr|hr)/:path*',
    {
      source: "/((?!api|_next/static|_next/image|favicon\\.ico|.*\\..*).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
