'use client';
import { Link } from '@/i18n/navigation';
import Image from 'next/image';
import { useLang } from '@/context/LangContext';
import { restaurantInfo } from '@/data/menuData';
import { FaInstagram, FaWhatsapp, FaMapLocationDot, FaPhone } from 'react-icons/fa6';

export default function Footer() {
  const { lang, t, tUI } = useLang();

  const labels = {
    phone: { tr: 'Telefon & Sipariş', en: 'Phone & Order', ar: 'الهاتف والطلب', zh: '电话与订餐', ru: 'Телефон и заказ' },
    hours: { tr: 'Çalışma Saatleri', en: 'Working Hours', ar: 'أوقات العمل', zh: '营业时间', ru: 'Часы работы' },
    hq: { tr: 'Merkez Şube (Eyüpsultan)', en: 'Main Branch (Eyüpsultan)', ar: 'الفرع الرئيسي (أيوب سلطان)', zh: '总店 (埃于普苏丹)', ru: 'Главный филиал (Эйюпсултан)' },
    orderMenu: { tr: 'Menü & Sipariş', en: 'Menu & Order', ar: 'القائمة والطلب', zh: '菜单与下单', ru: 'Меню и заказ' },
    aboutUs: { tr: 'Hakkımızda', en: 'About Us', ar: 'من نحن', zh: '关于我们', ru: 'О нас' },
    branches: { tr: 'Şubelerimiz & İletişim', en: 'Branches & Contact', ar: 'فروعنا وتواصل معنا', zh: '分店与联系', ru: 'Филиалы и контакты' },
    maps: { tr: 'Google Haritalar', en: 'Google Maps', ar: 'خرائط جوجل', zh: '谷歌地图', ru: 'Google Карты' },
    rights: { tr: 'Tüm hakları saklıdır.', en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.', zh: '版权所有。', ru: 'Все права защищены.' },
    creditPrefix: { tr: '', en: 'Designed and developed by ', ar: 'تصميم وتطوير ', zh: '由 ', ru: 'Сайт спроектировал и разработал ' },
    creditSuffix: { tr: ' tarafından tasarlandı ve geliştirildi', en: '', ar: '', zh: ' 设计与开发', ru: '' },
    devName: { tr: 'Hamed Mohamed', en: 'Hamed Mohamed', ar: 'حامد محمد', zh: 'Hamed Mohamed', ru: 'Хамед Мохамед' },
    tagline: { 
      tr: 'Eyüpsultan’ın Asya Gece Mutfağı. Taze sushi ve sıcak Asya lezzetleri gece 04:00’e kadar.',
      en: "Eyüpsultan's Asian Night Kitchen. Fresh sushi and hot Asian flavors until 04:00 AM.",
      ar: 'مطبخ إسطنبول الآسيوي الليلي. سوشي طازج ونكهات آسيوية حتى 04:00 فجراً.',
      zh: '埃于普苏丹深夜亚洲厨房。新鲜寿司与热烈风味相伴至凌晨04:00。',
      ru: 'Азиатская ночная кухня в Эйюпсултане. Свежие суши и горячие блюда до 04:00 утра.'
    }
  };

  const l = (key) => labels[key]?.[lang] ?? labels[key]?.en ?? '';
  const portfolioLocale = ['tr', 'en', 'ar'].includes(lang) ? lang : 'en';
  const phoneClean = restaurantInfo.phone.replace(/[^0-9]/g, '');

  return (
    <footer className="main-footer" role="contentinfo">
      <div className="main-footer__inner">
        {/* Column 1: Logo & Brand Manifesto */}
        <div className="main-footer__col main-footer__col--logo">
          <Link href="/" aria-label={tUI('footer_home_label') || 'Lucky Sushi & Chinese Home'}>
            <Image 
              src="/logo-dark-mode.webp" 
              alt={lang === 'tr' ? 'Lucky Sushi & Chinese Resmi Logosu' : lang === 'ar' ? 'الشعار الرسمي لـ Lucky Sushi & Chinese' : lang === 'ru' ? 'Официальный логотип Lucky Sushi & Chinese' : lang === 'zh' ? 'Lucky Sushi & Chinese 官方标志' : 'Lucky Sushi & Chinese Official Logo'}
              width={160}
              height={110}
              className="main-footer__logo-img"
            />
          </Link>
          <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--mist-beige)', lineHeight: 1.5, maxWidth: '280px' }}>
            {l('tagline')}
          </p>
        </div>

        {/* Column 2: Navigation Links */}
        <div className="main-footer__col main-footer__col--links">
          <Link href="/" className="main-footer__link">{tUI('nav_home')}</Link>
          <Link href="/menu" className="main-footer__link">{l('orderMenu')}</Link>
          <Link href="/branches" className="main-footer__link">{tUI('nav_branches') || l('branches')}</Link>
          <Link href="/about" className="main-footer__link">{l('aboutUs')}</Link>
          <Link href="/kvkk" className="main-footer__link">{lang === 'ar' ? 'الخصوصية (KVKK)' : lang === 'tr' ? 'Gizlilik & KVKK' : lang === 'ru' ? 'Конфиденциальность (KVKK)' : lang === 'zh' ? '隐私与 KVKK' : 'Privacy & KVKK'}</Link>
        </div>

        {/* Column 3: Contact & Hours */}
        <div className="main-footer__col main-footer__col--contact">
          <div className="main-footer__info-block">
            <h4>{l('phone')}</h4>
            <p>
              <a href={`tel:+${phoneClean}`} dir="ltr" style={{ color: 'inherit', textDecoration: 'none', unicodeBidi: 'isolate' }}>
                {restaurantInfo.phone}
              </a>
            </p>
          </div>
          <div className="main-footer__info-block">
            <h4>{l('hours')}</h4>
            <div style={{ fontSize: '0.84rem', lineHeight: 1.45, marginTop: '4px' }}>
              <p style={{ color: '#4ade80', fontWeight: 700, margin: '0 0 2px 0' }}>
                {lang === 'ar' ? 'الفرع الرئيسي (أليبيكوي): 10:45 - 04:00 فجراً (اليوم التالي)' :
                 lang === 'en' ? 'Main Branch (Alibeyköy): 10:45 AM - 04:00 AM (Next day)' :
                 lang === 'ru' ? 'Главный (Алибейкёй): 10:45 - 04:00 (след. дня)' :
                 lang === 'zh' ? '总店 (阿里贝科伊): 10:45 - 次日04:00' :
                 'Merkez (Alibeyköy): 10:45 - 04:00 (Ertesi gün)'}
              </p>
              <p style={{ color: 'rgba(246, 241, 232, 0.75)', margin: 0, fontSize: '0.78rem' }}>
                {lang === 'ar' ? 'الفروع الأخرى: 11:00 - 03:00 فجراً (اليوم التالي)' :
                 lang === 'en' ? 'Other Branches: 11:00 AM - 03:00 AM (Next day)' :
                 lang === 'ru' ? 'Другие филиалы: 11:00 - 03:00 (след. дня)' :
                 lang === 'zh' ? '其他分店: 11:00 - 次日03:00' :
                 'Diğer Şubeler: 11:00 - 03:00 (Ertesi gün)'}
              </p>
            </div>
          </div>
          <div className="main-footer__info-block">
            <h4>{l('hq')}</h4>
            <p>{t(restaurantInfo, 'address')}</p>
          </div>
        </div>

        {/* Column 4: Store Image & Verified Socials */}
        <div className="main-footer__col main-footer__col--store">
          <div className="main-footer__store-img-wrap">
            <Image 
              src="/images/floter.webp" 
              alt={lang === 'tr' ? 'Alibeyköy Eyüpsultan Lucky Sushi & Chinese Restoranı' : lang === 'ar' ? 'مطعم Lucky Sushi & Chinese في أليبيكوي، أيوب سلطان' : lang === 'ru' ? 'Ресторан Lucky Sushi & Chinese в Алибейкёе, Эйюпсултан' : lang === 'zh' ? '埃于普苏丹 Alibeyköy 的 Lucky Sushi & Chinese 餐厅' : 'Lucky Sushi & Chinese Restaurant Alibeyköy Eyüpsultan'}
              width={350}
              height={200}
              className="main-footer__store-img"
            />
          </div>
          <div className="main-footer__socials" role="group" aria-label={tUI('footer_socials_label') || 'Social media & direct channels'}>
            <a 
              href="https://www.instagram.com/lucky.sushi_chinese/" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Lucky Sushi & Chinese Instagram"
              title="Instagram @lucky.sushi_chinese"
            >
              <FaInstagram />
            </a>
            <a 
              href={`https://wa.me/${phoneClean}?text=${encodeURIComponent({tr:'Merhaba Lucky Sushi & Chinese (Alibeyköy), sipariş vermek istiyorum.',en:'Hello Lucky Sushi & Chinese (Alibeyköy), I would like to place an order.',ar:'مرحباً لاكي سوشي صيني (أليبيكوي)، أود تقديم طلب.',ru:'Здравствуйте, Lucky Sushi & Chinese (Алибейкёй)! Хочу сделать заказ.',zh:'您好 Lucky Sushi & Chinese（阿里贝科伊），我想点餐。'}[lang]||'Hello Lucky Sushi & Chinese (Alibeyköy), I would like to place an order.')}`}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label={tUI('footer_whatsapp_order') || 'Order on WhatsApp'}
              title={tUI('footer_whatsapp_title') || 'WhatsApp Order'}
              style={{ color: '#22c55e' }}
            >
              <FaWhatsapp />
            </a>
            <a 
              href={restaurantInfo.google_maps_url || restaurantInfo.branches[0].map}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label={l('maps')}
              title={l('maps')}
            >
              <FaMapLocationDot />
            </a>
            <a 
              href={`tel:+${phoneClean}`}
              aria-label={tUI('footer_call_title') || 'Call Directly'}
              title={tUI('footer_call_title') || 'Call Directly'}
            >
              <FaPhone />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright & Developer Credit */}
      <div className="main-footer__bottom" style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start', textAlign: 'start' }}>
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} Lucky Sushi & Chinese. {l('rights')}</p>
        <p style={{ fontSize: '0.8rem', color: 'var(--mist-beige)', margin: 0 }}>
          {l('creditPrefix')}
          <a
            href={`https://www.hamedmohamed.dev/${portfolioLocale}`}
            target="_blank"
            rel="noopener"
            style={{
              color: 'inherit',
              fontWeight: 600,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            {l('devName')}
          </a>
          {l('creditSuffix')}
        </p>
      </div>
    </footer>
  );
}
