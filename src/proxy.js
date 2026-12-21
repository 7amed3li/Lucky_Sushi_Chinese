import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';
import { refreshAdminSession } from '@/lib/supabase/proxy';
import { NextResponse } from 'next/server';

const LEGACY_REDIRECTS = new Map([
  ['/subeler', '/branches'], ['/şubeler', '/branches'], ['/anasayfa', '/'],
  ['/hakkımızda', '/about'], ['/sipariş', '/menu'], ['/iletişim', '/contact'], ['/menü', '/menu'],
  ['/siparis', '/menu'], ['/order', '/en/menu'], ['/iletisim', '/contact'],
  ['/hakkimizda', '/about'], ['/about-us', '/en/about'], ['/contact-us', '/en/contact'],
]);
for (const locale of ['en', 'ar', 'ru', 'zh']) {
  LEGACY_REDIRECTS.set(`/${locale}/about-us`, `/${locale}/about`);
  LEGACY_REDIRECTS.set(`/${locale}/hakkimizda`, `/${locale}/about`);
  LEGACY_REDIRECTS.set(`/${locale}/order`, `/${locale}/menu`);
  LEGACY_REDIRECTS.set(`/${locale}/siparis`, `/${locale}/menu`);
  LEGACY_REDIRECTS.set(`/${locale}/contact-us`, `/${locale}/contact`);
  LEGACY_REDIRECTS.set(`/${locale}/iletisim`, `/${locale}/contact`);
  LEGACY_REDIRECTS.set(`/${locale}/subeler`, `/${locale}/branches`);
}

const intlProxy = createMiddleware(routing);

export default function proxy(request) {
  const { pathname } = request.nextUrl;

  // Admin panel: not a language route - just keep the session fresh.
  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname.startsWith('/api/admin')
  ) {
    return refreshAdminSession(request);
  }

  let decodedPath = pathname;
  try { decodedPath = decodeURIComponent(pathname); } catch {}
  const legacyPath = decodedPath.length > 1 ? decodedPath.replace(/\/+$/, '') : decodedPath;
  // Cycle 194: uppercase canonical 308 (config redirects match case-insensitively, so do it here)
  const lowerPath = decodedPath.toLowerCase();
  if (decodedPath !== lowerPath && /^\/(?:(en|ar|ru|zh)\/)?(menu|branches|about|contact|kvkk)(\/|$)/.test(lowerPath)) {
    return NextResponse.redirect(new URL(lowerPath.replace(/\/+$/, ''), request.url), 308);
  }
  const legacyTarget = LEGACY_REDIRECTS.get(legacyPath);
  if (legacyTarget) {
    return NextResponse.redirect(new URL(legacyTarget, request.url), 308);
  }

  return intlProxy(request);
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/api/admin/:path*',
    '/((?!api|admin|_next|_vercel|.*\\..*).*)',
  ],
};
