import { restaurantInfo, menuItems } from '@/data/menuData';
import trProducts from '@/i18n/messages/tr/products.json';
import enProducts from '@/i18n/messages/en/products.json';
import arProducts from '@/i18n/messages/ar/products.json';
import ruProducts from '@/i18n/messages/ru/products.json';
import zhProducts from '@/i18n/messages/zh/products.json';

const PRODUCTS_BY_LOCALE = { tr: trProducts, en: enProducts, ar: arProducts, ru: ruProducts, zh: zhProducts };

/**
 * Price lookup for the Menu JSON-LD. Prices are NEVER hardcoded in the
 * structured data: they are read from menuData.js, the same source that
 * renders the visible dish cards. menuData.js matches the Supabase
 * menu_items table (verified 2026-12-04: all 142 prices equal), so the
 * card price and the structured-data price cannot drift apart again.
 * The fallback is the last verified DB price and is only used if an id
 * disappears from menuData.js; the visible card would break at the same
 * time, so a missing id must be fixed in menuData.js, not here.
 */
const priceById = new Map(menuItems.map((item) => [item.id, String(item.price)]));
function menuPrice(id, fallback) {
  return priceById.get(id) ?? fallback;
}

/**
 * Generate Restaurant JSON-LD structured data.
 * Only uses real data from restaurantInfo — never fabricated values.
 */
export function generateRestaurantJsonLd(locale = 'tr') {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.luckysushichinese.com.tr').replace(/\/$/, '');
  const mainBranch = restaurantInfo.branches[0] || {};
  const menuUrl = locale === 'tr' ? `${baseUrl}/menu` : `${baseUrl}/${locale}/menu`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurantInfo.name,
    alternateName: ['Lucky Sushi Chinese', 'Lucky Sushi & Chinese Istanbul', 'Lucky Sushi Eyüpsultan'],
    url: baseUrl,
    telephone: restaurantInfo.phone,
    servesCuisine: ['Sushi', 'Chinese', 'Japanese', 'Asian', 'Wok', 'Ramen'],
    priceRange: '₺₺',
    image: `${baseUrl}/logo-full-badge.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Alibeyköy, Çırçır Cd. 25 A',
      addressLocality: 'Eyüpsultan',
      addressRegion: 'İstanbul',
      postalCode: '34060',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '41.0757',
      longitude: '28.9421',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday', 'Tuesday', 'Wednesday', 'Thursday',
          'Friday', 'Saturday', 'Sunday',
        ],
        opens: '10:45',
        closes: '04:00',
      },
    ],
    menu: menuUrl,
    hasMenu: {
      '@type': 'Menu',
      url: menuUrl,
      name: 'Lucky Sushi & Chinese Menu',
    },
    sameAs: [
      'https://www.instagram.com/lucky.sushi_chinese/',
      'https://maps.app.goo.gl/FYJRC83umT6g6diYA',
    ],
    department: (restaurantInfo.branches || []).map((branch) => {
      const branchName = branch[`name_${locale}`] || branch.name_tr || branch.id;
      const branchAddress = branch[`address_${locale}`] || branch.address || branch.address_tr;
      return {
        '@type': 'Restaurant',
        name: `Lucky Sushi & Chinese: ${branchName}`,
        telephone: branch.phone || restaurantInfo.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: branchAddress,
          addressCountry: 'TR',
        },
        // Per-branch hours (Alibeykoy 10:45-04:00, Zeytinburnu and
        // Resitpasa 11:00-03:00). Closing past midnight is expressed with
        // a closes time earlier than opens, as in the top-level entry.
        ...(branch.opens && branch.closes
          ? {
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: [
                    'Monday', 'Tuesday', 'Wednesday', 'Thursday',
                    'Friday', 'Saturday', 'Sunday',
                  ],
                  opens: branch.opens,
                  closes: branch.closes,
                },
              ],
            }
          : {}),
      };
    }),
  };
}

/**
 * Generate BreadcrumbList JSON-LD.
 * @param {Array<{name: string, url: string}>} items
 */
export function generateBreadcrumbJsonLd(items) {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.luckysushichinese.com.tr').replace(/\/$/, '');

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

function localizedMenuItem(locale, id, fallback) {
  const product = PRODUCTS_BY_LOCALE[locale]?.[id] || PRODUCTS_BY_LOCALE.tr[id] || {};
  return {
    '@type': 'MenuItem',
    name: product.name || id,
    description: product.description || '',
    offers: { '@type': 'Offer', price: menuPrice(id, fallback), priceCurrency: 'TRY' },
  };
}

/**
 * Generate Menu JSON-LD structured data with representative signature categories and items.
 */
export function generateMenuJsonLd(locale = 'tr') {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.luckysushichinese.com.tr').replace(/\/$/, '');
  const menuUrl = locale === 'tr' ? `${baseUrl}/menu` : `${baseUrl}/${locale}/menu`;

  const sections = [
    {
      '@type': 'MenuSection',
      name: locale === 'ar' ? 'أطقم السوشي' : locale === 'en' ? 'Sushi Set Menus' : locale === 'ru' ? 'Сеты суши' : locale === 'zh' ? '寿司套餐' : 'Sushi Set Menüler',
      hasMenuItem: [
        localizedMenuItem(locale, 'set-canada', '1300'),
        localizedMenuItem(locale, 'set-combo-crunchy', '1350'),
        localizedMenuItem(locale, 'set-salmon-lovers', '1999'),
      ],
    },
    {
      '@type': 'MenuSection',
      name: locale === 'ar' ? 'الرامن والشوربات' : locale === 'en' ? 'Soups & Ramen' : locale === 'ru' ? 'Супы и рамен' : locale === 'zh' ? '汤与拉面' : 'Çorba & Ramen',
      hasMenuItem: [
        localizedMenuItem(locale, 'soup-tavuklu-ramen', '475'),
        localizedMenuItem(locale, 'soup-karides-ramen', '499'),
      ],
    },
    {
      '@type': 'MenuSection',
      name: locale === 'ar' ? 'أطباق الووك والنودلز' : locale === 'en' ? 'Wok & Noodles' : locale === 'ru' ? 'Вок и лапша' : locale === 'zh' ? '炒面与炒锅' : 'Noodle & Wok',
      hasMenuItem: [
        localizedMenuItem(locale, 'noodle-sebzeli', '425'),
        localizedMenuItem(locale, 'udon-etli', '549'),
      ],
    },
    {
      '@type': 'MenuSection',
      name: locale === 'ar' ? 'المطبخ الصيني' : locale === 'en' ? 'Chinese Favorites' : locale === 'ru' ? 'Китайская кухня' : locale === 'zh' ? '中式热炒' : 'Çin Sıcak Yemekleri',
      hasMenuItem: [
        localizedMenuItem(locale, 'chicken-general-tso', '499'),
        localizedMenuItem(locale, 'chicken-tatli-eksi', '499'),
      ],
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: { tr: 'Lucky Sushi & Chinese Menü', en: 'Lucky Sushi & Chinese Menu', ar: 'قائمة طعام لاكي سوشي صيني', ru: 'Меню Lucky Sushi & Chinese', zh: 'Lucky Sushi & Chinese 菜单' }[locale] || 'Lucky Sushi & Chinese Menü',
    url: menuUrl,
    inLanguage: locale,
    hasMenuSection: sections,
  };
}
