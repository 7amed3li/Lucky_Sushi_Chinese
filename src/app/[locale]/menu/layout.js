import { getRouteCanonicalAndAlternates, getOgLocale } from '@/lib/seo';
import { generateMenuJsonLd, generateBreadcrumbJsonLd } from '@/lib/structuredData';

const MENU_META = {
  tr: {
    title: "Menü: Sushi, Noodle & Ramen, Alibeyköy 04:00'e Kadar | Lucky Sushi",
    description: "Lucky Sushi & Chinese güncel menüsü: 142 çeşit taze sushi setleri, sıcak wok lezzetleri, çıtır roll'lar ve ramen çeşitleri. İstanbul sushi menü fiyatları ve ramen ve noodle menüsü bu sayfada güncel haliyle listelenir; Eyüpsultan Alibeyköy, Zeytinburnu ve Sarıyer Reşitpaşa sipariş verin; Alibeyköy 04:00'e, diğer mutfaklar 03:00'e kadar açık.",
  },
  en: {
    title: "Menu: Sushi, Wok & Ramen, Alibeyköy Until 04:00 | Lucky Sushi",
    description: "Explore our full menu: 142 authentic Asian dishes, specialty sushi rolls, sizzling wok noodles, and hearty ramen. Sushi menu prices in Istanbul and our ramen and noodle menu are listed live on this page; delivery and takeaway from Alibeyköy, Zeytinburnu and Sarıyer Reşitpaşa; Alibeyköy until 04:00, other kitchens until 03:00.",
  },
  ar: {
    title: "قائمة الطعام: سوشي ورامن، أليبيكوي حتى 04:00 | لاكي سوشي",
    description: "استكشف قائمتنا الكاملة: 142 صنفاً من السوشي الطازج، الرولز المقرمشة، نودلز الووك والرامن الساخن. قائمة سوشي وأسعارها في إسطنبول وقائمة رامن ونودلز محدثة في هذه الصفحة؛ توصيل واستلام من أليبيكوي وزيتين بورنو وساريير رشيت باشا؛ أليبيكوي حتى 04:00 وبقية المطابخ حتى 03:00.",
  },
  ru: {
    title: "Меню: суши, вок и рамен, Алибейкёй до 04:00 | Lucky Sushi",
    description: "Полное меню Lucky Sushi & Chinese: 142 азиатских блюда, авторские роллы, горячий вок и сытный рамен Меню суши и цены в Стамбуле, а также меню рамена и лапши обновляются на этой странице; доставка из Алибейкёя, Зейтинбурну и Сарыер Решитпаша; Алибейкёй до 04:00, остальные кухни до 03:00.",
  },
  zh: {
    title: "菜单: 寿司、炒面与拉面，阿里贝科伊至凌晨04:00 | Lucky Sushi",
    description: "浏览 Lucky Sushi & Chinese 完整菜单：142款精选亚洲美食、特色寿司卷、经典炒面与拉面，伊斯坦布尔寿司菜单价格与拉面菜单在本页实时更新；阿里贝科伊、宰廷布尔努与萨勒耶尔赖希特帕夏外送与自提；阿里贝科伊至凌晨04:00，其他厨房至凌晨03:00。",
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
