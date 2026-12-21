'use client';

import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  FaWhatsapp, FaStar, FaMotorcycle,
  FaBookOpen, FaLocationDot,
  FaPhone, FaMapLocationDot, FaClock, FaBagShopping, FaStore
} from 'react-icons/fa6';
import { GiChopsticks, GiSushis } from 'react-icons/gi';
import { LuFish, LuFlame, LuMapPinHouse, LuMoon } from 'react-icons/lu';
import { useLang } from '@/context/LangContext';
import { useBranch } from '@/context/BranchContext';
import { restaurantInfo, menuItems } from '@/data/menuData';
import Header from '@/components/Header';
import RotatingDishShowcase from '@/components/RotatingDishShowcase';
import DishCard from '@/components/DishCard';
import DishModal from '@/components/DishModal';
import CartDrawer from '@/components/CartDrawer';
import FaqAccordion from '@/components/FaqAccordion';

// 6 Curated Iconic Bestsellers
const CURATED_BESTSELLER_IDS = [
  'set-canada',
  'set-salmon-lovers',
  'sr-california-8',
  'sr-ebi-tempura',
  'soup-karides-ramen',
  'chicken-general-tso',
];

function HomeContent() {
  const { lang, t, tUI, dir } = useLang();
  const { selectedBranch, openBranchModal } = useBranch();
  const searchParams = useSearchParams();

  const paramDishId = searchParams.get('dish');
  const initialDish = useMemo(() => {
    if (!paramDishId) return null;
    return menuItems.find((item) => item.id === paramDishId) || null;
  }, [paramDishId]);

  const [selectedItem, setSelectedItem] = useState(initialDish);

  // Sync if searchParams change
  useEffect(() => {
    const dishId = searchParams.get('dish');
    if (dishId) {
      const match = menuItems.find((item) => item.id === dishId);
      if (match) setSelectedItem(match);
    } else {
      setSelectedItem(null);
    }
  }, [searchParams]);

  // Popstate listener (for browser Back/Forward)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const dishId = params.get('dish');
      if (dishId) {
        const match = menuItems.find((item) => item.id === dishId);
        setSelectedItem(match || null);
      } else {
        setSelectedItem(null);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenDish = (dish) => {
    setSelectedItem(dish);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('dish', dish.id);
      const qs = url.searchParams.toString();
      window.history.pushState({ dish: dish.id }, '', url.pathname + (qs ? `?${qs}` : '') + url.hash);
    }
  };

  const handleCloseDish = () => {
    setSelectedItem(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('dish');
      const qs = url.searchParams.toString();
      window.history.replaceState(null, '', url.pathname + (qs ? `?${qs}` : '') + url.hash);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      document.documentElement.style.setProperty('--scroll-y', `${scrollY * 0.35}px`);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHeroOrderClick = (e) => {
    e.preventDefault();
    if (!selectedBranch) {
      openBranchModal((branch) => {
        const clean = (branch.whatsapp || branch.phone).replace(/[^0-9]/g, '');
        const branchTitle = branch[`name_${lang}`] || branch.name_tr;
        const msg = encodeURIComponent(
          lang === 'ar' ? `مرحباً لاكي سوشي صيني (${branchTitle})، أود تقديم طلب من المنيو.` :
          lang === 'en' ? `Hello Lucky Sushi & Chinese (${branchTitle}), I would like to place an order from the menu.` :
          lang === 'ru' ? `Здравствуйте, Lucky Sushi & Chinese (${branchTitle})! Хочу сделать заказ по меню.` :
          lang === 'zh' ? `您好 Lucky Sushi & Chinese (${branchTitle})，我想根据菜单点餐。` :
          `Merhaba Lucky Sushi & Chinese (${branchTitle}), menüden sipariş vermek istiyorum.`
        );
        window.open(`https://wa.me/${clean}?text=${msg}`, '_blank');
      });
    } else {
      const clean = (selectedBranch.whatsapp || selectedBranch.phone).replace(/[^0-9]/g, '');
      const branchTitle = selectedBranch[`name_${lang}`] || selectedBranch.name_tr;
      const msg = encodeURIComponent(
        lang === 'ar' ? `مرحباً لاكي سوشي صيني (${branchTitle})، أود تقديم طلب من المنيو.` :
        lang === 'en' ? `Hello Lucky Sushi & Chinese (${branchTitle}), I would like to place an order from the menu.` :
        lang === 'ru' ? `Здравствуйте, Lucky Sushi & Chinese (${branchTitle})! Хочу сделать заказ по меню.` :
        lang === 'zh' ? `您好 Lucky Sushi & Chinese (${branchTitle})，我想根据菜单点餐。` :
        `Merhaba Lucky Sushi & Chinese (${branchTitle}), menüden sipariş vermek istiyorum.`
      );
      window.open(`https://wa.me/${clean}?text=${msg}`, '_blank');
    }
  };

  const whatsappGreetings = {
    tr: 'Merhaba Lucky Sushi & Chinese, menüden sipariş vermek istiyorum.',
    en: 'Hello Lucky Sushi & Chinese, I would like to place an order from the menu.',
    ar: 'مرحباً لاكي سوشي صيني، أود تقديم طلب من المنيو.',
    ru: 'Здравствуйте, Lucky Sushi & Chinese! Хочу сделать заказ по меню.',
    zh: '您好 Lucky Sushi & Chinese，我想根据菜单点餐。',
  };
  const waHeroText = encodeURIComponent(whatsappGreetings[lang] || whatsappGreetings.tr);

  // Retrieve curated products
  const bestsellers = CURATED_BESTSELLER_IDS
    .map((id) => menuItems.find((item) => item.id === id))
    .filter(Boolean);

  return (
    <>
      <Header />

      <main id="main-content" className="home-main">
        {/* ── 1. Hero Section (Controlled Dark Moment) ────────────────────────────── */}
        <section className="home-hero" aria-label={tUI('hero_welcome') || 'Welcome'}>
          {/* Video Background */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="home-hero__video-bg"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="home-hero__video-overlay" aria-hidden="true" />
          
          <div className="home-hero__glow" aria-hidden="true" />
          <div className="home-hero__inner">
            <div className="home-hero__badge-wrap">
              <div className="home-hero__logo-box">
                <Image
                  src="/logo-full-badge.png"
                  alt={lang === 'tr' ? 'Lucky Sushi & Chinese Resmi Logosu' : lang === 'ar' ? 'الشعار الرسمي لـ Lucky Sushi & Chinese' : lang === 'ru' ? 'Официальный логотип Lucky Sushi & Chinese' : lang === 'zh' ? 'Lucky Sushi & Chinese 官方标志' : 'Lucky Sushi & Chinese Official Logo'}
                  width={140}
                  height={100}
                  className="home-hero__logo-img"
                  priority
                />
              </div>
            </div>

            <p className="home-hero__tag">{tUI('home_hero_tag')}</p>
            <h1 className="home-hero__title">
              Lucky <span>Sushi</span> & Chinese
            </h1>
            <p className="home-hero__sub">{tUI('home_hero_sub')}</p>

            <div className="home-hero__cta-group">
              <Link href="/menu" className="btn-hero-primary" id="hero-menu-cta">
                <GiSushis aria-hidden="true" />
                <span>{tUI('explore_menu_btn')}</span>
                <span aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
              </Link>

              <button
                type="button"
                onClick={handleHeroOrderClick}
                className="btn-hero-secondary"
                id="hero-whatsapp-cta"
                style={{ cursor: 'pointer', border: 'none' }}
              >
                <FaWhatsapp aria-hidden="true" />
                <span>{tUI('order_now_btn')}</span>
              </button>

              <Link
                href="/branches"
                className="btn-hero-tertiary"
                id="hero-branches-cta"
              >
                <FaStore aria-hidden="true" />
                <span>{tUI('home_hero_branches_cta')}</span>
              </Link>
            </div>
            <p role="note" style={{marginTop:'14px',fontSize:'0.9rem',fontWeight:600,color:'rgba(255,255,255,0.88)'}}>{{tr:'Minimum paket servis tutarı: 500 ₺',en:'Minimum delivery order: 500 ₺',ar:'الحد الأدنى لطلب التوصيل: 500 ₺',ru:'Минимальная сумма доставки: 500 ₺',zh:'最低外送金额: 500 ₺'}[lang]||'Minimum delivery order: 500 ₺'}</p>
          </div>
        </section>

        {/* ── 2. Stats Strip (Sleek Bridge Overlap) ────────────────────────── */}
        <div className="home-stats-wrapper">
          <div className="home-stats-strip">
            <div className="home-stat-item">
              <span className="home-stat-icon" aria-hidden="true"><LuMoon /></span>
              <span className="home-stat-val">{tUI('home_stats_hours')}</span>
            </div>
            <div className="home-stat-divider" aria-hidden="true" />
            <div className="home-stat-item">
              <span className="home-stat-icon" aria-hidden="true"><GiChopsticks /></span>
              <span className="home-stat-val">{tUI('home_stats_dishes')}</span>
            </div>
            <div className="home-stat-divider" aria-hidden="true" />
            <div className="home-stat-item">
              <span className="home-stat-icon" aria-hidden="true"><FaStar /></span>
              <span className="home-stat-val">{tUI('home_stats_rating')}</span>
            </div>
            <div className="home-stat-divider" aria-hidden="true" />
            <div className="home-stat-item">
              <span className="home-stat-icon" aria-hidden="true"><FaMotorcycle /></span>
              <span className="home-stat-val">{tUI('home_stats_delivery')}</span>
            </div>
          </div>
        </div>

        {/* ── 3. Marquee Ticker ───────────────────────────── */}
        <div className="home-marquee-wrap" aria-hidden="true">
          <div className="home-marquee-track">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="home-marquee-item">
                {(() => { const mq = {tr:['SUSHI & ÇİN MUTFAĞI','SICAK WOK & RAMEN',"ALİBEYKÖY 04:00'E KADAR AÇIK",'İYİ YEMEK · İYİ ŞANS','HER GÜN TAZE','LUCKY SUSHI & CHINESE','GECE ASYA LEZZETLERİ'],en:['SUSHI & CHINESE','HOT WOK & RAMEN','ALIBEYKÖY OPEN UNTIL 04:00','GOOD FOOD · GOOD FORTUNE','FRESH EVERY DAY','LUCKY SUSHI & CHINESE','LATE NIGHT ASIAN FLAVORS'],ar:['سوشي ومطبخ صيني','ووك ورامن ساخن','أليبيكوي مفتوح حتى 04:00','طعام طيب · حظ طيب','طازج كل يوم','لاكي سوشي صيني','نكهات آسيوية ليلية'],ru:['СУШИ И КИТАЙСКАЯ КУХНЯ','ГОРЯЧИЙ ВОК И РАМЕН','АЛИБЕЙКЁЙ ОТКРЫТ ДО 04:00','ВКУСНАЯ ЕДА · УДАЧА','СВЕЖЕЕ КАЖДЫЙ ДЕНЬ','LUCKY SUSHI & CHINESE','НОЧНЫЕ АЗИАТСКИЕ ВКУСЫ'],zh:['寿司与中餐','热炒面与拉面','ALIBEYKÖY 营业至凌晨04:00','美食 · 好运','每日新鲜','LUCKY SUSHI & CHINESE','深夜亚洲风味']}[lang]||[]; return (<>
                <GiSushis /><span>{mq[0]}</span>
                <LuFlame /><span>{mq[1]}</span>
                <LuMoon /><span>{mq[2]}</span>
                <FaStar /><span>{mq[3]}</span>
                <LuFish /><span>{mq[4]}</span>
                <GiChopsticks /><span>{mq[5]}</span>
                <FaMotorcycle /><span>{mq[6]}</span>
                </>); })()}
              </div>
            ))}
          </div>
        </div>

        {/* ── 4. Rotating Dish Showcase ── */}
        <RotatingDishShowcase onOpen={handleOpenDish} />

        {/* ── 5. Curated Bestsellers Grid (4-6 Products with Direct Add-to-Cart) ── */}
        <section className="home-bestsellers-section" style={{ maxWidth: '1100px', margin: '0 auto', padding: 'var(--sp-8) var(--page-pad)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--sp-6)' }}>
            <span className="home-section-badge">
              <FaStar style={{ marginInlineEnd: '6px' }} aria-hidden="true" />
              {tUI('bestsellers_section_title')}
            </span>
            <h2 className="home-section-title" style={{ marginTop: '8px' }}>
              {tUI('bestsellers_section_title')}
            </h2>
            <p className="home-section-sub" style={{ maxWidth: '640px', margin: '8px auto 0' }}>
              {tUI('bestsellers_section_sub')}
            </p>
          </div>

          <div className="lucky-products-grid" style={{ marginBottom: 'var(--sp-6)' }}>
            {bestsellers.map((item) => (
              <DishCard
                key={item.id}
                item={item}
                onClick={() => handleOpenDish(item)}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--sp-4)' }}>
            <Link
              href="/menu"
              className="btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 28px',
                fontSize: '0.95rem',
                fontWeight: 700,
                textDecoration: 'none'
              }}
            >
              <GiSushis size={18} />
              <span>{tUI('bestsellers_view_all')}</span>
              <span aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
            </Link>
          </div>
        </section>

        {/* ── 6. Why Choose Us (3 Feature Pillars) ──────── */}
        <section className="home-features-section">
          <div className="home-features-header">
            <span className="home-section-badge">
              <FaStar style={{ marginInlineEnd: '6px' }} aria-hidden="true" />
              {tUI('home_features_title')}
            </span>
            <h2 className="home-section-title">{tUI('home_features_title')}</h2>
            <p className="home-section-sub">{tUI('home_features_sub')}</p>
          </div>

          <div className="home-features-grid">
            <div className="home-feature-card">
              <div className="flex items-center justify-center gap-3" style={{ marginBottom: 'var(--sp-2)' }}>
                <span className="home-feature-icon" style={{ marginBottom: 0 }} aria-hidden="true"><LuFish /></span>
                <h3 className="home-feature-title" style={{ marginBottom: 0 }}>{tUI('feature_fresh_title')}</h3>
              </div>
              <p className="home-feature-desc">{tUI('feature_fresh_desc')}</p>
            </div>

            <div className="home-feature-card">
              <div className="flex items-center justify-center gap-3" style={{ marginBottom: 'var(--sp-2)' }}>
                <span className="home-feature-icon" style={{ marginBottom: 0 }} aria-hidden="true"><LuFlame /></span>
                <h3 className="home-feature-title" style={{ marginBottom: 0 }}>{tUI('feature_wok_title')}</h3>
              </div>
              <p className="home-feature-desc">{tUI('feature_wok_desc')}</p>
            </div>

            <div className="home-feature-card">
              <div className="flex items-center justify-center gap-3" style={{ marginBottom: 'var(--sp-2)' }}>
                <span className="home-feature-icon" style={{ marginBottom: 0 }} aria-hidden="true"><LuMoon /></span>
                <h3 className="home-feature-title" style={{ marginBottom: 0 }}>{tUI('feature_night_title')}</h3>
              </div>
              <p className="home-feature-desc">{tUI('feature_night_desc')}</p>
            </div>
          </div>
        </section>

        {/* ── 7. Story Section (Authentic Brand Manifesto) ────────────────────── */}
        <section className="home-story-section">
          <div className="home-story-grid">
            <div>
              <span className="home-section-badge">
                <FaBookOpen style={{ marginInlineEnd: '6px' }} aria-hidden="true" />
                {tUI('nav_about')}
              </span>
              <h2 className="home-story-title">{tUI('home_story_teaser_title')}</h2>
              <p className="home-story-desc">{tUI('home_story_teaser_p1')}</p>
              <p className="home-story-desc">{tUI('home_story_teaser_p2')}</p>
              <Link href="/about" className="btn-hero-secondary" style={{ marginTop: 'var(--sp-4)', display: 'inline-flex' }}>
                <span>{tUI('read_full_story')}</span>
                <span aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
              </Link>
            </div>

            <div className="home-story-teaser__media">
              <div className="home-story-card-visual">
                <Image
                  src="/logo-full-badge.png"
                  alt={lang === 'tr' ? 'Lucky Sushi & Chinese Mirası' : lang === 'ar' ? 'تراث Lucky Sushi & Chinese' : lang === 'ru' ? 'Наследие Lucky Sushi & Chinese' : lang === 'zh' ? 'Lucky Sushi & Chinese 传承' : 'Lucky Sushi & Chinese Heritage'}
                  width={220}
                  height={160}
                  className="home-story-logo-art"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 8. Location & Order Channels ──────────────── */}
        <section className="home-visit-section" id="locations">
          <div className="home-visit-header">
            <span className="home-section-badge">
              <FaLocationDot style={{ marginInlineEnd: '6px' }} aria-hidden="true" />
              {tUI('nav_contact')}
            </span>
            <h2 className="home-section-title">{tUI('visit_us_title')}</h2>
          </div>

          <div className="home-visit-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 'var(--sp-4)' }}>
            {restaurantInfo.branches.map((branch) => {
              const whatsappClean = branch.whatsapp.replace(/[^0-9]/g, '');
              const branchPhoneClean = branch.phone.replace(/[^0-9]/g, '');
              const branchBadge = branch[`badge_${lang}`] || branch.badge_tr;
              const branchName = branch[`name_${lang}`] || branch.name_tr || branch.name;
              const branchAddress = branch[`address_${lang}`] || branch.address;
              const branchHours = branch[`hours_${lang}`] || branch.hours_tr;
              const branchCoverage = branch[`coverage_${lang}`] || branch.coverage_tr;
              
              const branchMsg = encodeURIComponent(
                lang === 'ar' ? `مرحباً لاكي سوشي صيني (${branchName})، أود تقديم طلب من المنيو.` :
                lang === 'en' ? `Hello Lucky Sushi & Chinese (${branchName}), I would like to place an order from the menu.` :
                lang === 'ru' ? `Здравствуйте, Lucky Sushi & Chinese (${branchName})! Хочу сделать заказ по меню.` :
                lang === 'zh' ? `您好 Lucky Sushi & Chinese (${branchName})，我想根据菜单点餐。` :
                `Merhaba Lucky Sushi & Chinese (${branchName}), menüden sipariş vermek istiyorum.`
              );
              
              return (
                <div key={branch.id} className="home-visit-card" style={{ display: 'flex', flexDirection: 'column', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="home-visit-icon" aria-hidden="true"><LuMapPinHouse /></span>
                    <span style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      background: branch.type === 'delivery-only' ? 'rgba(239, 68, 68, 0.12)' : 'rgba(40, 122, 63, 0.1)',
                      color: branch.type === 'delivery-only' ? '#ef4444' : 'var(--color-brand-primary)',
                      padding: '3px 8px',
                      borderRadius: '4px'
                    }}>
                      {branchBadge}
                    </span>
                  </div>
                  <h3 className="home-visit-name" style={{ marginBottom: '4px' }}>{branchName}</h3>

                  <p className="home-visit-text" style={{ fontSize: '0.86rem', marginBottom: '6px' }}>{branchAddress}</p>
                  
                  {branchCoverage && (
                    <p style={{ fontSize: '0.76rem', color: 'var(--mist-beige)', opacity: 0.85, marginBottom: '8px' }}>
                      <FaLocationDot aria-hidden="true" /> <strong>{lang === 'ar' ? 'التغطية:' : lang === 'tr' ? 'Bölge:' : lang === 'ru' ? 'Зона доставки:' : lang === 'zh' ? '配送区域:' : 'Coverage:'}</strong> {branchCoverage}
                    </p>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.84rem', color: '#1f5d30', fontWeight: 700, marginBottom: 'var(--sp-3)', marginTop: 'auto' }}>
                    <FaClock size={13} aria-hidden="true" />
                    <span>{branchHours}</span>
                  </div>
                  
                  <div className="home-visit-actions" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <a
                      href={`https://wa.me/${whatsappClean}?text=${branchMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                        background: '#25D366', color: 'white', padding: '11px 14px', borderRadius: 'var(--btn-radius)',
                        fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none', transition: 'background var(--transition-fast)',
                        boxShadow: '0 2px 8px rgba(37, 211, 102, 0.25)'
                      }}
                    >
                      <FaWhatsapp size={16} aria-hidden="true" />
                      <span>{lang === 'ar' ? 'طلب عبر واتساب' : lang === 'tr' ? 'WhatsApp ile Sipariş' : lang === 'ru' ? 'Заказ через WhatsApp' : lang === 'zh' ? 'WhatsApp 下单' : 'Order via WhatsApp'}</span>
                    </a>
                    <div style={{ display: 'grid', gridTemplateColumns: branch.map ? '1fr 1fr' : '1fr', gap: '8px' }}>
                      <a
                        href={`tel:${branchPhoneClean}`}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                          border: '1px solid var(--color-border)', background: 'var(--color-surface)',
                          color: 'var(--color-text-primary)', padding: '9px 8px', borderRadius: 'var(--btn-radius)',
                          textAlign: 'center', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        <FaPhone size={12} aria-hidden="true" />
                        <span>{tUI('branch_call_btn') || (lang === 'ar' ? 'اتصال' : lang === 'tr' ? 'Ara' : 'Call')}</span>
                      </a>
                      {branch.map && (
                        <a
                          href={branch.map}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                            border: '1px solid var(--color-border)', background: 'var(--color-surface)',
                            color: 'var(--color-text-primary)', padding: '9px 8px', borderRadius: 'var(--btn-radius)',
                            textAlign: 'center', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          <FaMapLocationDot size={12} aria-hidden="true" />
                          <span>{tUI('branch_directions_btn') || (lang === 'ar' ? 'الخريطة' : lang === 'tr' ? 'Harita' : 'Map')}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 'var(--sp-6)' }}>
            <Link
              href="/branches"
              className="btn-secondary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              <span>{tUI('nav_branches')}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
        <FaqAccordion />
      </main>

      {/* Selected Item Modal */}
      {selectedItem && (
        <DishModal
          item={selectedItem}
          onClose={handleCloseDish}
        />
      )}

      {/* Shopping Cart Drawer */}
      <CartDrawer />
    </>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
