import Link from 'next/link';
import { getLocale } from 'next-intl/server';

const T = {
  tr: { title: 'Sayfa Bulunamadı | Lucky Sushi & Chinese', h: 'Sayfa Bulunamadı', p: 'Aradığınız sayfa bulunamadı. Menüye dönebilirsiniz.', btn: 'Menüye Dön', href: '/menu' },
  en: { title: 'Page Not Found | Lucky Sushi & Chinese', h: 'Page Not Found', p: 'The page you are looking for was not found. Head back to the menu.', btn: 'Go to Menu', href: '/en/menu' },
  ar: { title: 'الصفحة غير موجودة | لاكي سوشي صيني', h: 'الصفحة غير موجودة', p: 'الصفحة التي تبحث عنها غير موجودة. يمكنك العودة إلى القائمة.', btn: 'العودة للقائمة', href: '/ar/menu' },
  ru: { title: 'Страница не найдена | Lucky Sushi & Chinese', h: 'Страница не найдена', p: 'Запрашиваемая страница не найдена. Вернитесь в меню.', btn: 'Перейти в меню', href: '/ru/menu' },
  zh: { title: '页面未找到 | Lucky Sushi & Chinese', h: '页面未找到', p: '您查找的页面不存在，请返回菜单。', btn: '返回菜单', href: '/zh/menu' },
};

export async function generateMetadata() {
  const locale = await getLocale().catch(() => 'tr');
  const t = T[locale] || T.tr;
  return { title: { absolute: t.title }, robots: { index: false, follow: false }, alternates: { canonical: null } };
}

export default async function LocaleNotFound() {
  const locale = await getLocale().catch(() => 'tr');
  const t = T[locale] || T.tr;
  return (
    <main style={{ padding: '60px 20px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3.5rem', margin: '0 0 12px' }}>404</h1>
      <h2 style={{ margin: '0 0 12px' }}>{t.h}</h2>
      <p style={{ margin: '0 0 24px' }}>{t.p}</p>
      <Link href={t.href} style={{ display: 'inline-block', background: '#b91c1c', color: '#fff', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontWeight: 700 }}>{t.btn}</Link>
    </main>
  );
}
