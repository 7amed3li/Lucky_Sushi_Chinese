import { getRouteCanonicalAndAlternates, getOgLocale } from '@/lib/seo';
import { generateBreadcrumbJsonLd } from '@/lib/structuredData';

// Weekly ISR (see app/[locale]/layout.js).
export const revalidate = 604800;

const BRANCHES_META = {
  tr: {
    title: "Şubeler: Alibeyköy 04:00, Zeytinburnu, Sarıyer | Lucky Sushi",
    description: "Alibeyköy 04:00\'e, Zeytinburnu ve Sarıyer Reşitpaşa 03:00\'e kadar açık. İstanbul\'da üç Lucky Sushi & Chinese şubesi: adres, telefon ve WhatsApp siparişi.",
  },
  en: {
    title: "Branches: Alibeyköy Until 04:00, Zeytinburnu, Sarıyer | Lucky Sushi",
    description: "Alibeyköy until 04:00, Zeytinburnu and Sarıyer Reşitpaşa until 03:00. Three Lucky Sushi & Chinese branches in Istanbul: address, phone and WhatsApp order.",
  },
  ar: {
    title: "فروعنا: أليبيكوي حتى 04:00، زيتين بورنو، ساريير | لاكي سوشي",
    description: "أليبيكوي حتى 04:00، وزيتين بورنو وساريير رشيت باشا حتى 03:00. ثلاثة فروع لاكي سوشي صيني في إسطنبول: العنوان والهاتف وطلب واتساب.",
  },
  ru: {
    title: "Филиалы: Алибейкёй до 04:00, Зейтинбурну, Сарыер | Lucky Sushi",
    description: "Алибейкёй до 04:00, Зейтинбурну и Сарыер Решитпаша до 03:00. Три филиала Lucky Sushi & Chinese в Стамбуле: адрес, телефон и заказ в WhatsApp.",
  },
  zh: {
    title: "分店: 阿里贝科伊至凌晨04:00、宰廷布尔努、萨勒耶尔 | Lucky Sushi",
    description: "阿里贝科伊营业至凌晨04:00，宰廷布尔努与萨勒耶尔赖希特帕夏至凌晨03:00。伊斯坦布尔三家Lucky Sushi & Chinese分店：地址、电话与WhatsApp下单。",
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
