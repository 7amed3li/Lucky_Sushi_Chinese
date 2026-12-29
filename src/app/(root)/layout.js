import { fontVariables } from '@/lib/fonts';

/**
 * Root layout for the bare "/" route only (the public site's real root
 * layout is app/[locale]/layout.js and /admin has its own). The next-intl
 * proxy rewrites "/" to the default locale, so this segment's page is just
 * a redirect fallback; it still needs a root layout of its own because
 * there is no app/layout.js above it.
 */
export default function RootSegmentLayout({ children }) {
  return (
    <html lang="tr" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
