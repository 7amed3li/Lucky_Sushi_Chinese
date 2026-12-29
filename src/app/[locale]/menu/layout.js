import { getRouteCanonicalAndAlternates, getOgLocale } from '@/lib/seo';
import { generateMenuJsonLd, generateBreadcrumbJsonLd } from '@/lib/structuredData';

// Weekly ISR (see app/[locale]/layout.js).
export const revalidate = 604800;

const MENU_META = {
  tr: {
    title: "Menü: Sushi, Noodle & Ramen, Alibeyköy 04:00'e Kadar | Lucky Sushi",
    description: "Alibeyköy 04:00'e, Zeytinburnu ve Reşitpaşa 03:00'e kadar açık. 142 çeşit sushi, wok noodle ve ramen, güncel fiyatlarla. Minimum sipariş 500 ₺.",
  },
  en: {
    title: "Menu: Sushi, Wok & Ramen, Alibeyköy Until 04:00 | Lucky Sushi",
    description: "Alibeyköy until 04:00, Zeytinburnu and Reşitpaşa until 03:00. 142 sushi, wok noodle and ramen dishes with live prices. Minimum order 500 ₺.",
  },
  ar: {
    title: "قائمة الطعام: سوشي ورامن، أليبيكوي حتى 04:00 | لاكي سوشي",
    description: "أليبيكوي حتى 04:00، وزيتين بورنو ورشيت باشا حتى 03:00. 142 صنف سوشي ونودلز ووك ورامن بأسعار محدثة. الحد الأدنى للطلب 500 ₺.",
  },
  ru: {
    title: "Меню: суши, вок и рамен, Алибейкёй до 04:00 | Lucky Sushi",
    description: "Алибейкёй до 04:00, Зейтинбурну и Решитпаша до 03:00. 142 блюда: суши, лапша вок и рамен, цены актуальны. Минимальный заказ 500 ₺.",
  },
  zh: {
    title: "菜单: 寿司、炒面与拉面，阿里贝科伊至凌晨04:00 | Lucky Sushi",
    description: "阿里贝科伊营业至凌晨04:00，宰廷布尔努与赖希特帕夏至凌晨03:00。142款寿司、炒面与拉面，价格实时更新。最低订单500 ₺。",
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const alternates = getRouteCanonicalAndAlternates('/menu', locale);
  const meta = MENU_META[locale] || MENU_META.tr;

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
          alt: "Lucky Sushi & Chinese Menu",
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

export default async function MenuLayout({ children, params }) {
  const { locale } = await params;
  const menuJsonLd = generateMenuJsonLd(locale);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: locale === 'ar' ? 'الرئيسية' : locale === 'en' ? 'Home' : 'Ana Sayfa', url: locale === 'tr' ? '/' : `/${locale}` },
    { name: locale === 'ar' ? 'قائمة الطعام' : locale === 'en' ? 'Menu' : 'Menü', url: locale === 'tr' ? '/menu' : `/${locale}/menu` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
