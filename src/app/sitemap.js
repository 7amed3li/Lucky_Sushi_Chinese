import { ACTIVE_LOCALE_CODES, DEFAULT_LOCALE } from '@/i18n/config/locales';
import { menuItems } from '@/data/menuData';

// Weekly ISR (see app/[locale]/layout.js).
export const revalidate = 604800;

export default function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.luckysushichinese.com.tr').replace(/\/$/, '');

  // Last-change rule (do not go back to one static date for every URL):
  // - 2026-12-18 is the real date of this cycle's changes: the F13-F16
  //   translation fixes (footer Privacy link RU/ZH, logo alt per locale,
  //   cart delivery-only suffix removal, address placeholders) touch the
  //   shared chrome (Footer, cart, address form) in all 5 locales, so
  //   every URL below changed on 2026-12-18. Bump this constant whenever
  //   shared content or structured data changes again.
  // - Dish pages additionally consider each dish's last_reviewed_at from
  //   menuData.js (the dish content date); the later of the two wins.
  // - /tasarim-gelistirme is intentionally NOT listed: it is Hamed's
  //   developer case-study page about building this site, not a customer
  //   page, and its layout also carries robots noindex.
  const LAST_SHARED_CHANGE = new Date('2026-12-23T00:00:00.000Z');

  const pages = [
    { path: '', changeFrequency: 'weekly', priority: 1.0, lastModified: LAST_SHARED_CHANGE },
    { path: '/menu', changeFrequency: 'weekly', priority: 0.95, lastModified: LAST_SHARED_CHANGE },
    { path: '/branches', changeFrequency: 'monthly', priority: 0.85, lastModified: new Date('2026-12-26T00:00:00.000Z') },
    { path: '/about', changeFrequency: 'monthly', priority: 0.7, lastModified: LAST_SHARED_CHANGE },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7, lastModified: LAST_SHARED_CHANGE },
    { path: '/kvkk', changeFrequency: 'yearly', priority: 0.4, lastModified: LAST_SHARED_CHANGE },
  ];

  // Add individual SEO product landing pages for every dish
  menuItems.forEach((item) => {
    const contentDate = item.last_reviewed_at ? new Date(item.last_reviewed_at) : LAST_SHARED_CHANGE;
    pages.push({
      path: `/menu/${item.id}`,
      changeFrequency: 'weekly',
      priority: 0.85,
      lastModified: contentDate > LAST_SHARED_CHANGE ? contentDate : LAST_SHARED_CHANGE,
    });
  });

  const getLocalizedUrl = (pagePath, locale) => {
    if (locale === DEFAULT_LOCALE) {
      // Homepage: no trailing slash, byte-identical to the canonical /
      // og:url / hreflang Next.js renders for the root URL.
      return pagePath ? `${baseUrl}${pagePath}` : baseUrl;
    }
    return `${baseUrl}/${locale}${pagePath}`;
  };

  const sitemapEntries = [];

  pages.forEach((page) => {
    const alternatesLanguages = {};
    ACTIVE_LOCALE_CODES.forEach((locale) => {
      alternatesLanguages[locale] = getLocalizedUrl(page.path, locale);
    });
    alternatesLanguages['x-default'] = getLocalizedUrl(page.path, DEFAULT_LOCALE);

    ACTIVE_LOCALE_CODES.forEach((locale) => {
      sitemapEntries.push({
        url: getLocalizedUrl(page.path, locale),
        lastModified: page.lastModified || new Date('2026-12-18T00:00:00.000Z'),
        changeFrequency: page.changeFrequency,
        priority: locale === DEFAULT_LOCALE ? page.priority : Math.max(0.3, Number((page.priority - 0.05).toFixed(2))),
        alternates: {
          languages: alternatesLanguages,
        },
      });
    });
  });

  return sitemapEntries;
}
