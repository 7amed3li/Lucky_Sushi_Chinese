import { getRouteCanonicalAndAlternates, getOgLocale } from '@/lib/seo';
import { generateBreadcrumbJsonLd } from '@/lib/structuredData';

const BRANCHES_META = {
  tr: {
    title: "Şubeler: Alibeyköy 04:00, Zeytinburnu, Sarıyer | Lucky Sushi",
    description: "Lucky Sushi & Chinese İstanbul şubeleri: Alibeyköy (Merkez Restoran & Gel-Al), Zeytinburnu (Gel-Al & Paket Servis), Sarıyer Reşitpaşa (Paket Servis Mutfak). Alibeyköy sushi siparişi 04:00\'e, Zeytinburnu ve Sarıyer Reşitpaşa teslimat 03:00\'e kadar.",
  },
  en: {
    title: "Branches: Alibeyköy Until 04:00, Zeytinburnu, Sarıyer | Lucky Sushi",
    description: "Find Lucky Sushi & Chinese branches in Istanbul: Alibeyköy (Dine-in & Takeaway), Zeytinburnu (Pickup & Delivery), and Sarıyer Reşitpaşa (Delivery Cloud Kitchen). Sushi delivery in Alibeykoy until 04:00, Zeytinburnu takeaway and Sarıyer delivery until 03:00.",
  },
  ar: {
    title: "فروعنا: أليبيكوي حتى 04:00، زيتين بورنو، ساريير | لاكي سوشي",
    description: "فروع لاكي سوشي صيني في إسطنبول: فرع أليبيكوي (مطعم وجلسات)، زيتين بورنو (استلام وتوصيل)، وساريير رشيت باشا (مطبخ توصيل). توصيل سوشي في أليبيكوي حتى الرابعة فجراً، واستلام زيتين بورنو وتوصيل ساريير حتى الثالثة.",
  },
  ru: {
    title: "Филиалы: Алибейкёй до 04:00, Зейтинбурну, Сарыер | Lucky Sushi",
    description: "Филиалы Lucky Sushi & Chinese в Стамбуле: Алибейкёй (главный ресторан), Зейтинбурну (самовывоз и доставка), Сарыер Решитпаша (кухня доставки). Доставка суши в Алибейкёй до 04:00, самовывоз в Зейтинбурну и доставка в Сарыер до 03:00.",
  },
  zh: {
    title: "分店: 阿里贝科伊至凌晨04:00、宰廷布尔努、萨勒耶尔 | Lucky Sushi",
    description: "Lucky Sushi & Chinese 伊斯坦布尔分店信息：阿里贝科伊（堂食与自提总店）、宰廷布尔努（自提与外送）及萨勒耶尔赖希特帕夏（专属外送厨房）。阿里贝科伊寿司外卖至凌晨04:00，宰廷布尔努外带与萨勒耶尔外卖至凌晨03:00。",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const alternates = getRouteCanonicalAndAlternates('/branches', locale);
  const meta = BRANCHES_META[locale] || BRANCHES_META.tr;

  return {
    title: meta.title,
    description: meta.description,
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
          alt: "Lucky Sushi & Chinese Branches",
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

export default async function BranchesLayout({ children, params }) {
  const { locale } = await params;
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: locale === 'ar' ? 'الرئيسية' : locale === 'en' ? 'Home' : 'Ana Sayfa', url: locale === 'tr' ? '/' : `/${locale}` },
    { name: locale === 'ar' ? 'فروعنا وتواصل معنا' : locale === 'en' ? 'Branches & Contact' : 'Şubelerimiz & İletişim', url: locale === 'tr' ? '/branches' : `/${locale}/branches` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
