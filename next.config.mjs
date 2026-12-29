import createNextIntlPlugin from 'next-intl/plugin';

/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    // Cap srcset widths at 1200 (default goes to 3840): dish/card
    // images render at a few hundred px, so larger candidates only
    // waste image-optimization transforms.
    deviceSizes: [640, 750, 828, 1080, 1200],
  },
  // Security headers
  async headers() {
    return [
      {
        // Static media from public/ (dish photos, hero videos, logos):
        // cache a week at the CDN/browser instead of revalidating every
        // visit. Not immutable: a same-name replacement still lands
        // within the week, and deploys purge the CDN copy.
        source: '/:path(.*\\.(?:jpg|jpeg|png|webp|svg|ico|mp4))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
      { source: '/siparis', destination: '/menu', permanent: true },
      { source: '/order', destination: '/en/menu', permanent: true },
      { source: '/iletisim', destination: '/contact', permanent: true },
      { source: '/hakkimizda', destination: '/about', permanent: true },
      { source: '/about-us', destination: '/en/about', permanent: true },
      { source: '/contact-us', destination: '/en/contact', permanent: true },
      { source: '/subeler', destination: '/branches', permanent: true },
      { source: '/şubeler', destination: '/branches', permanent: true },
      { source: '/anasayfa', destination: '/', permanent: true },
      { source: '/hakkımızda', destination: '/about', permanent: true },
      { source: '/sipariş', destination: '/menu', permanent: true },
      { source: '/iletişim', destination: '/contact', permanent: true },
      { source: '/menü', destination: '/menu', permanent: true },
      { source: '/tr', destination: '/', permanent: true },
      { source: '/tr/menu', destination: '/menu', permanent: true },
      { source: '/tr/branches', destination: '/branches', permanent: true },
      { source: '/tr/branches/', destination: '/branches', permanent: true },
      ...['en', 'ar', 'ru', 'zh'].flatMap((locale) => [
        { source: `/${locale}/about-us`, destination: `/${locale}/about`, permanent: true },
        { source: `/${locale}/hakkimizda`, destination: `/${locale}/about`, permanent: true },
        { source: `/${locale}/order`, destination: `/${locale}/menu`, permanent: true },
        { source: `/${locale}/siparis`, destination: `/${locale}/menu`, permanent: true },
        { source: `/${locale}/contact-us`, destination: `/${locale}/contact`, permanent: true },
        { source: `/${locale}/iletisim`, destination: `/${locale}/contact`, permanent: true },
        { source: `/${locale}/subeler`, destination: `/${locale}/branches`, permanent: true },
      ]),
      ...[
        ['/siparis/', '/menu'], ['/order/', '/en/menu'], ['/iletisim/', '/contact'],
        ['/hakkimizda/', '/about'], ['/about-us/', '/en/about'], ['/contact-us/', '/en/contact'],
        ['/subeler/', '/branches'], ['/şubeler/', '/branches'], ['/anasayfa/', '/'],
        ['/hakkımızda/', '/about'], ['/sipariş/', '/menu'], ['/iletişim/', '/contact'], ['/menü/', '/menu'],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
      ...['en', 'ar', 'ru', 'zh'].flatMap((locale) => [
        { source: `/${locale}/about-us/`, destination: `/${locale}/about`, permanent: true },
        { source: `/${locale}/hakkimizda/`, destination: `/${locale}/about`, permanent: true },
        { source: `/${locale}/order/`, destination: `/${locale}/menu`, permanent: true },
        { source: `/${locale}/siparis/`, destination: `/${locale}/menu`, permanent: true },
        { source: `/${locale}/contact-us/`, destination: `/${locale}/contact`, permanent: true },
        { source: `/${locale}/iletisim/`, destination: `/${locale}/contact`, permanent: true },
        { source: `/${locale}/subeler/`, destination: `/${locale}/branches`, permanent: true },
      ]),
      // Cycle 194: uppercase and trailing-slash canonical 308s
      ...['/menu/','/branches/','/about/','/contact/','/kvkk/'].map((source) => ({ source, destination: source.slice(0,-1), permanent: true })),
      ...['en','ar','ru','zh'].flatMap((locale) => [
        { source: `/${locale}/`, destination: `/${locale}`, permanent: true },
        ...['menu','branches','about','contact','kvkk'].map((p) => ({ source: `/${locale}/${p}/`, destination: `/${locale}/${p}`, permanent: true })),
      ]),
      {
        source: '/sitemap_index.xml',
        destination: '/sitemap.xml',
        permanent: true,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.js');

export default withNextIntl(nextConfig);
