import './admin.css';
import { fontVariables } from '@/lib/fonts';

/**
 * Admin root layout. There is no app/layout.js above it (the public site's
 * root layout is app/[locale]/layout.js, which keeps public pages static),
 * so this segment owns its own <html>/<body>, stylesheet and brand fonts.
 * Admin pages stay force-dynamic + no-store; nothing here is cached.
 */
export const metadata = {
  title: { default: 'Admin', template: '%s | Lucky Sushi Admin' },
  description: 'Lucky Sushi & Chinese — staff admin panel.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: '/admin' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#F6F1E8',
};

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <div className="admin-root" lang="en" dir="ltr">
          {children}
        </div>
      </body>
    </html>
  );
}
