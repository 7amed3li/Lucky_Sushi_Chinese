import { notFound } from 'next/navigation';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getDir, getLocale as getLocaleConfig } from '@/i18n/config/locales';
import { fontVariables } from '@/lib/fonts';

import { getRouteCanonicalAndAlternates, getOgLocale } from '@/lib/seo';
import { generateRestaurantJsonLd } from '@/lib/structuredData';
import { Analytics } from '@vercel/analytics/next';
import { CartProvider } from '@/context/CartContext';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { BranchProvider } from '@/context/BranchContext';
import { DeliveryProvider } from '@/context/DeliveryContext';
import Footer from '@/components/Footer';
import MobileBottomBar from '@/components/MobileBottomBar';
import BranchModal from '@/components/BranchModal';
import ContactClickTracker from '@/components/ContactClickTracker';

// Public-website styles. Loaded here so the admin panel never downloads them.
import '../globals.css';
import '../footer.css';

// Weekly ISR for every public page. Content only changes on deploy or a
// menu edit, and a deploy purges the cache anyway; the weekly window just
// stops Vercel re-rendering these pages on every visit (they used to be
// fully dynamic because the old root layout above this segment called
// getLocale(), which reads request headers).
export const revalidate = 604800;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#F6F1E8',
};

const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.luckysushichinese.com.tr').replace(/\/$/, '');

const HOMEPAGE_META = {
  tr: {
    title: "Lucky Sushi Alibeyköy: Gece 04:00'e Kadar Sushi · İstanbul",
    description: "Taze sushi, sıcak wok ve ramen Eyüpsultan Alibeyköy, İstanbul'da. Alibeyköy 04:00'e, Zeytinburnu ve Reşitpaşa 03:00'e kadar açık. Minimum paket servis 500 ₺.",
  },
  en: {
    title: "Lucky Sushi Alibeyköy: Sushi Until 04:00 AM · Istanbul",
    description: "Fresh sushi, hot wok and ramen in Alibeyköy, Istanbul. Alibeyköy until 04:00 AM, Zeytinburnu and Reşitpaşa until 03:00 AM. Minimum delivery order: 500 ₺.",
  },
  ar: {
    title: "لاكي سوشي أليبيكوي: سوشي حتى 04:00 فجرًا · إسطنبول",
    description: "أشهى أطقم السوشي الطازجة، ونودلز الووك الساخنة والرامن في إسطنبول. أليبيكوي حتى 04:00 فجرًا، ومطبخا زيتين بورنو ورشيت باشا حتى 03:00 فجرًا. توصيل واستلام مباشر.",
  },
  ru: {
    title: "Lucky Sushi Алибейкёй: суши до 04:00 · Стамбул",
    description: "Свежие сеты суши, горячая лапша вок и сытный рамен в Стамбуле. Алибейкёй открыт до 04:00, кухни Зейтинбурну и Решитпаши до 03:00. Доставка и самовывоз.",
  },
  zh: {
    title: "幸运寿司阿里贝科伊：寿司营业至凌晨04:00 · 伊斯坦布尔",
    description: "新鲜寿司套餐、镬气炒面与暖心拉面。伊斯坦布尔阿里贝科伊营业至凌晨04:00，宰廷布尔努与赖希特帕夏厨房营业至凌晨03:00，支持外送与自提。",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();

  const alternates = getRouteCanonicalAndAlternates('', locale);
  const meta = HOMEPAGE_META[locale] || HOMEPAGE_META.tr;

  return {
    metadataBase: new URL(baseUrl),
    title: { absolute: meta.title },
    description: meta.description,
    keywords: [
      "sushi istanbul", "sushi eyüpsultan", "sushi alibeyköy", "çin restoranı istanbul",
      "ramen istanbul", "wok istanbul", "asya mutfağı istanbul", "gece açık sushi istanbul",
      "late night sushi istanbul", "sushi delivery istanbul", "lucky sushi",
      "سوشي اسطنبول", "مطعم اسيوي اسطنبول", "مطعم صيني اسطنبول", "寿司 伊斯坦布尔", "суши стамбул"
    ],
    robots: { index: true, follow: true },
    manifest: '/manifest.json',
    other: {
      "theme-color": "#F6F1E8",
      "color-scheme": "light",
    },
    alternates,
    openGraph: {
      type: 'website',
      locale: getOgLocale(locale),
      title: meta.title,
      description: meta.description,
      url: alternates.canonical,
      siteName: "Lucky Sushi & Chinese",
      images: [
        {
          url: "/logo-full-badge.png",
          width: 800,
          height: 600,
          alt: "Lucky Sushi & Chinese",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/logo-full-badge.png"],
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const localeConfig = getLocaleConfig(locale);
  if (!localeConfig) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const restaurantJsonLd = generateRestaurantJsonLd(locale);

  // This segment is the public site's root layout (there is no app/layout.js
  // above it): it owns <html>/<body> so lang/dir come from the route param
  // and pages stay static. /admin has its own root layout.
  return (
    <html lang={locale} dir={getDir(locale)} className={fontVariables} suppressHydrationWarning>
      <body suppressHydrationWarning>
    <NextIntlClientProvider locale={locale} messages={messages}>
      {/* Structured Data: Restaurant */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
      />
      <a href="#main-content" className="skip-link">{messages.ui.skip_to_content}</a>
      <BranchProvider>
        <CurrencyProvider>
          <CartProvider>
            <DeliveryProvider>
              {children}
              <Footer />
              <MobileBottomBar />
              <BranchModal />
            </DeliveryProvider>
          </CartProvider>
        </CurrencyProvider>
      </BranchProvider>
      <Analytics />
          <ContactClickTracker />
    </NextIntlClientProvider>
      </body>
    </html>
  );
}
