import { getRouteCanonicalAndAlternates } from '@/lib/seo';
import { generateMenuJsonLd, generateBreadcrumbJsonLd } from '@/lib/structuredData';

const MENU_META = {
  tr: {
    title: "Menü: Sushi Setleri, Noodle, Wok & Ramen | Lucky Sushi & Chinese",
    description: "Lucky Sushi & Chinese güncel menüsü: 142 çeşit taze sushi setleri, sıcak wok lezzetleri, çıtır roll'lar ve ramen çeşitleri. İstanbul sushi menü fiyatları ve ramen ve noodle menüsü bu sayfada güncel haliyle listelenir; Eyüpsultan Alibeyköy, Zeytinburnu ve Sarıyer Reşitpaşa sipariş verin.",
  },
  en: {
    title: "Menu: Fresh Sushi Sets, Wok, Noodles & Ramen | Lucky Sushi & Chinese",
    description: "Explore our full menu: 142 authentic Asian dishes, specialty sushi rolls, sizzling wok noodles, and hearty ramen. Sushi menu prices in Istanbul and our ramen and noodle menu are listed live on this page; delivery and takeaway from Alibeyköy, Zeytinburnu and Sarıyer Reşitpaşa.",
  },
  ar: {
    title: "قائمة الطعام: أطقم السوشي، النودلز والرامن | لاكي سوشي صيني",
    description: "استكشف قائمتنا الكاملة: 142 صنفاً من السوشي الطازج، الرولز المقرمشة، نودلز الووك والرامن الساخن. قائمة سوشي وأسعارها في إسطنبول وقائمة رامن ونودلز محدثة في هذه الصفحة؛ توصيل واستلام من أليبيكوي وزيتين بورنو وساريير رشيت باشا.",
  },
  ru: {
    title: "Меню: Сеты суши, лапша вок и рамен | Lucky Sushi & Chinese",
    description: "Полное меню Lucky Sushi & Chinese: 142 азиатских блюда, авторские роллы, горячий вок и сытный рамен Меню суши и цены в Стамбуле, а также меню рамена и лапши обновляются на этой странице; доставка из Алибейкёя, Зейтинбурну и Сарыер Решитпаша.",
  },
  zh: {
    title: "菜单: 新鲜寿司组合、炒面与拉面 | Lucky Sushi & Chinese",
    description: "浏览 Lucky Sushi & Chinese 完整菜单：142款精选亚洲美食、特色寿司卷、经典炒面与拉面，伊斯坦布尔寿司菜单价格与拉面菜单在本页实时更新；Alibeyköy、Zeytinburnu 与 Sarıyer Reşitpaşa 外送与自提。",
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
