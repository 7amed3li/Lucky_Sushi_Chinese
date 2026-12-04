'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useLang } from '@/context/LangContext';
import { useCart } from '@/context/CartContext';
import { useCurrency } from '@/context/CurrencyContext';
import { useBranch } from '@/context/BranchContext';
import { useDelivery } from '@/context/DeliveryContext';
import AddressModal from '@/components/checkout/AddressModal';
import { validateCartPrices, buildWhatsAppOrderUrl } from '@/services/orderValidationService';
import { restaurantInfo } from '@/data/menuData';
import KVKKModal from '@/components/KVKKModal';
import { FaShieldHalved, FaLocationDot, FaCircleInfo, FaRotate, FaTriangleExclamation, FaGlobe, FaPhone, FaClipboardList, FaUser, FaPen, FaWhatsapp, FaMoneyBillWave, FaCreditCard } from 'react-icons/fa6';
import { GiSushis } from 'react-icons/gi';
import SvgFlag from '@/components/SvgFlag';

import trProducts from '@/i18n/messages/tr/products.json';
import enProducts from '@/i18n/messages/en/products.json';
import arProducts from '@/i18n/messages/ar/products.json';
import ruProducts from '@/i18n/messages/ru/products.json';
import zhProducts from '@/i18n/messages/zh/products.json';

const CATALOGS = {
  tr: trProducts,
  en: enProducts,
  ar: arProducts,
  ru: ruProducts,
  zh: zhProducts,
};

const LANG_NAMES = {
  tr: 'Türkçe',
  ar: 'العربية',
  en: 'English',
  ru: 'Русский',
  zh: '中文',
};

const ADDRESS_STORAGE_KEY = 'lucky_customer_address';

export default function CartDrawer() {
  const { lang, tUI } = useLang();
  const { formatPrice } = useCurrency();
  const { selectedBranch, selectedBranchId, openBranchModal } = useBranch();
  const {
    cart, isCartOpen, setIsCartOpen,
    addToCart, removeFromCart, deleteItem, clearCart,
    cartCount, cartSubtotal, isMinDeliveryReached, minDeliveryTl,
  } = useCart();

  // Cart language state
  const [cartLang, setCartLang] = useState('tr');
  const [isKvkkOpen, setIsKvkkOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  // Delivery Context state
  const {
    districtId,
    neighborhoodId,
    streetDetails,
    validationState,
  } = useDelivery();

  const [checkoutNotice, setCheckoutNotice] = useState('');

  // Payment method: 'cash' (Kapıda Nakit) or 'card' (Kapıda Kart)
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const hasValidDeliveryAddress = Boolean(
    validationState?.isValid &&
    streetDetails?.street?.trim() &&
    streetDetails?.buildingNo?.trim() &&
    streetDetails?.name?.trim() &&
    streetDetails?.phone?.trim()
  );

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  const labels = {
    banner: {
      tr: 'Siparişinizi vermek için bu listeyi garsona gösterin veya WhatsApp ile sipariş verin',
      en: 'Show this list to the waiter or order via WhatsApp',
      ar: 'اعرض هذه القائمة للنادل لتقديم طلبك أو اطلب عبر واتساب',
      ru: 'Покажите этот список официانту или закажите через WhatsApp',
      zh: '请向服务员出示此清单或通过WhatsApp下单',
    },
    title: { tr: 'Siparişiniz', en: 'Your Cart', ar: 'سلة الطلب', ru: 'Ваша корзина', zh: '购物车' },
    empty: { tr: 'Sepetiniz boş', en: 'Your cart is empty', ar: 'سلتك فارغة', ru: 'Корзина пуста', zh: '购物车为空' },
    emptyHint: { tr: 'Lezzetleri keşfetmeye başlayın', en: 'Start exploring our dishes', ar: 'ابدأ باستكشاف أطباقنا', ru: 'Начните выбирать блюда', zh: '开始探索美食' },
    subtotal: { tr: 'Toplam Tutar', en: 'Total', ar: 'المجموع الكلي', ru: 'Итого', zh: '合计' },
    checkout: { tr: 'WhatsApp ile Sipariş Ver', en: 'Order via WhatsApp', ar: 'اطلب عبر واتساب', ru: 'Заказ через WhatsApp', zh: 'WhatsApp下单' },
    minNotice: {
      tr: `Minimum paket servis tutarı: ${formatPrice(minDeliveryTl)}`,
      en: `Minimum delivery order: ${formatPrice(minDeliveryTl)}`,
      ar: `الحد الأدنى لطلب التوصيل: ${formatPrice(minDeliveryTl)}`,
      ru: `Минимальная сумма доставки: ${formatPrice(minDeliveryTl)}`,
      zh: `最低外送金额: ${formatPrice(minDeliveryTl)}`,
    },
    remove: { tr: 'Kaldır', en: 'Remove', ar: 'حذف', ru: 'Удалить', zh: '删除' },
    clear: { tr: 'Tümünü Temizle', en: 'Clear All', ar: 'مسح الكل', ru: 'Очистить всё', zh: '清空' },
    branchTitle: {
      tr: 'Sipariş Şubesi',
      en: 'Ordering Branch',
      ar: 'فرع الطلب والتوصيل',
      ru: 'Филиал заказа',
      zh: '订餐分店',
    },
    branchSelectPrompt: {
      tr: 'Lütfen Önce Şube Seçin (Zorunlu)',
      en: 'Please Select Branch (Required)',
      ar: 'يرجى اختيار الفرع أولاً (إجباري)',
      ru: 'Пожалуйста, выберите филиал (обязательно)',
      zh: '请先选择分店（必选）',
    },
    branchChange: {
      tr: 'Değiştir',
      en: 'Change',
      ar: 'تعديل',
      ru: 'Изменить',
      zh: '修改',
    },
    // Address labels
    addressTitle: {
      tr: 'Teslimat Adresi',
      en: 'Delivery Address',
      ar: 'عنوان التوصيل (Teslimat Adresi)',
      ru: 'Адрес доставки',
      zh: '送餐地址',
    },
    addressRequiredNotice: {
      tr: 'Sipariş vermeden önce lütfen teslimat adresinizi girin',
      en: 'Please add your delivery address before ordering',
      ar: 'يرجى إدخال عنوان التوصيل أولاً قبل إرسال الطلب',
      ru: 'Пожалуйста, введите адрес доставки перед заказом',
      zh: '下单前请输入送餐地址',
    },
    addressAddPrompt: {
      tr: 'Teslimat Adresi Girin (Zorunlu)',
      en: 'Add Delivery Address (Required)',
      ar: 'إضافة عنوان التوصيل (إجباري للطلب)',
      ru: 'Введите адрес доставки (обязательно)',
      zh: '添加送餐地址（必填）',
    },
    addressEdit: {
      tr: 'Değiştir',
      en: 'Change',
      ar: 'تعديل',
      ru: 'Изменить',
      zh: '修改',
    },
    addressNamePlaceholder: {
      tr: 'Ad Soyad',
      en: 'Full Name',
      ar: 'الاسم (Ad Soyad)',
      ru: 'Имя Фамилия',
      zh: '姓名',
    },
    cityLabel: { tr: 'Şehir / İl', en: 'City (İl)', ar: 'المدينة (İl / Şehir)', ru: 'Город', zh: '城市' },
    districtLabel: { tr: 'İlçe', en: 'District (İlçe)', ar: 'المنطقة (İlçe)', ru: 'Район', zh: '区/县' },
    neighborhoodLabel: { tr: 'Mahalle', en: 'Neighborhood (Mahalle)', ar: 'الحي (Mahalle)', ru: 'Микрорайон', zh: '街区' },
    streetLabel: { tr: 'Cadde / Sokak', en: 'Street (Cadde/Sokak)', ar: 'الشارع (Cadde / Sokak)', ru: 'Улица', zh: '街道' },
    buildingLabel: { tr: 'Bina No', en: 'Building No', ar: 'رقم المبنى (Bina No)', ru: 'Дом', zh: '楼号' },
    floorLabel: { tr: 'Kat', en: 'Floor (Kat)', ar: 'الدور / الطابق (Kat)', ru: 'Этаж', zh: '楼层' },
    aptLabel: { tr: 'Daire No', en: 'Apt No (Daire)', ar: 'رقم الشقة (Daire No)', ru: 'Квартира', zh: '门牌号' },
    noteLabel: { tr: 'Sipariş / Adres Notu', en: 'Note', ar: 'ملاحظة (Not)', ru: 'Примечания', zh: '备注' },
    phoneLabel: { tr: 'Telefon Numarası', en: 'Phone', ar: 'رقم الهاتف (Telefon)', ru: 'Телефон', zh: '电话' },
    addressSave: {
      tr: 'Adresi Kaydet',
      en: 'Save Address',
      ar: 'حفظ العنوان',
      ru: 'Сохранить адрес',
      zh: '保存地址',
    },
    addressCancel: {
      tr: 'Vazgeç',
      en: 'Cancel',
      ar: 'إلغاء',
      ru: 'Отмена',
      zh: '取消',
    },
    kvkkNotice: {
      tr: 'Verileriniz KVKK kapsamında yalnızca sipariş teslimatı için kullanılır; WhatsApp üzerinden seçtiğiniz şubeye iletilir.',
      en: 'Your data is solely processed for delivery and forwarded directly to your chosen branch via WhatsApp.',
      ar: 'تُستخدم بياناتكم حصراً لتجهيز الطلب وتوصيله وتُرسل مباشرة للفرع المختار عبر واتساب.',
      ru: 'Ваши данные используются исключительно для доставки и передаются в выбранный филиал через WhatsApp.',
      zh: '您的信息仅用于餐品配送，并通过WhatsApp直接发送至您所选的分店。',
    },
    kvkkLink: {
      tr: 'Aydınlatma Metni & Gizlilik Bildirimi (KVKK)',
      en: 'Privacy Notice (KVKK)',
      ar: 'إشعار الخصوصية وحماية البيانات (KVKK)',
      ru: 'Положение о конфиденциальности',
      zh: '隐私保护声明 (KVKK)',
    },
  };

  const l = (key) => labels[key]?.[cartLang] || labels[key]?.tr || '';

  // Get product name in specified language
  const getItemName = (item, targetLang) => {
    const catalog = CATALOGS[targetLang];
    if (catalog && catalog[item.id]?.name) {
      return catalog[item.id].name;
    }
    return item[`name_${targetLang}`] || item.name_tr || item.name_en || item.name || '';
  };

  const handleCheckoutClick = (e) => {
    e.preventDefault();
    setCheckoutNotice('');

    // 1. Minimum order check (500 TL)
    if (cartSubtotal < minDeliveryTl) {
      setCheckoutNotice(
        cartLang === 'ar' ? `الحد الأدنى لطلب التوصيل هو ${formatPrice(minDeliveryTl)}` :
        cartLang === 'en' ? `Minimum delivery order is ${formatPrice(minDeliveryTl)}` :
        cartLang === 'ru' ? `Минимальная сумма доставки: ${formatPrice(minDeliveryTl)}` :
        cartLang === 'zh' ? `最低外送金额为 ${formatPrice(minDeliveryTl)}` :
        `Minimum paket servis tutarı: ${formatPrice(minDeliveryTl)}`
      );
      return;
    }

    // 2. Branch selection
    if (!selectedBranch) {
      openBranchModal();
      return;
    }

    // 3. Delivery Address validation
    if (!hasValidDeliveryAddress) {
      setIsAddressModalOpen(true);
      return;
    }

    // 5. Price freshness verification
    const { isFresh } = validateCartPrices(cart);
    if (!isFresh) {
      setCheckoutNotice(
        cartLang === 'ar' ? 'تم تحديث أسعار المنتجات في القائمة. يرجى مراجعة الإجمالي ثم إرسال الطلب.' :
        cartLang === 'en' ? 'Product prices were updated. Please review the total and order again.' :
        cartLang === 'ru' ? 'Цены меню обновились. Проверьте итоговую сумму и отправьте заказ снова.' :
        cartLang === 'zh' ? '菜单价格已更新，请确认新总额后再次下单。' :
        'Menü fiyatlarımız güncellendi. Lütfen yeni toplamı kontrol edip siparişi tekrar gönderiniz.'
      );
      return;
    }

    // 6. Build WhatsApp URL and handoff
    const deliveryAddress = {
      name: streetDetails?.name,
      phone: streetDetails?.phone,
      city: 'İstanbul',
      district: districtId,
      neighborhood: validationState?.neighborhoodName,
      street: streetDetails?.street,
      buildingNo: streetDetails?.buildingNo,
      floor: streetDetails?.floor,
      apartmentNo: streetDetails?.apartmentNo,
      note: streetDetails?.note,
    };

    const url = buildWhatsAppOrderUrl({
      branch: selectedBranch,
      cart,
      cartSubtotal,
      deliveryAddress,
      paymentMethod: paymentMethod === 'card' ? 'Kapıda Kart' : 'Kapıda Nakit',
    });

    window.open(url, '_blank');
  };

  const isRtl = cartLang === 'ar';

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay${isCartOpen ? ' open' : ''}`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden={!isCartOpen}
      />

      {/* Drawer */}
      <aside
        className={`cart-drawer${isCartOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={l('title')}
        dir={isRtl ? 'rtl' : 'ltr'}
        style={{
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '100vh',
        }}
      >
        {/* Waiter / Online Banner */}
        <div
          className="cart-drawer__banner"
          style={{
            background: 'rgba(246, 241, 232, 0.04)',
            color: 'var(--mist-beige)',
            padding: '5px 16px',
            fontSize: '0.7rem',
            lineHeight: 1.3,
            fontWeight: 500,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '5px',
            letterSpacing: '0.01em',
          }}
        >
          <FaClipboardList size={11} style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>{l('banner')}</span>
        </div>

        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">{l('title')} ({cartCount})</h2>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                style={{ fontSize: '0.78rem', color: 'var(--mist-beige)', cursor: 'pointer', background: 'none', border: 'none', padding: '6px 4px' }}
              >
                {l('clear')}
              </button>
            )}
            <button
              type="button"
              className="cart-drawer__close"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Instant Language Switcher (No Reload) */}
        {lang !== 'tr' && (
          <div style={{ padding: '8px 20px 0' }}>
            <div
              style={{
                display: 'flex',
                gap: '3px',
                padding: '3px',
                background: 'rgba(246, 241, 232, 0.05)',
                border: '1px solid rgba(246, 241, 232, 0.09)',
                borderRadius: '999px',
              }}
            >
              <button
                type="button"
                onClick={() => setCartLang('tr')}
                style={{
                  flex: 1,
                  padding: '7px 10px',
                  fontSize: '0.8rem',
                  fontWeight: cartLang === 'tr' ? 700 : 500,
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: cartLang === 'tr' ? '#3e5343' : 'transparent',
                  color: cartLang === 'tr' ? '#FFFFFF' : 'var(--mist-beige)',
                  transition: 'all 0.15s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <SvgFlag code="tr" size={15} />
                <span>Garson Modu (Türkçe)</span>
              </button>

              <button
                type="button"
                onClick={() => setCartLang(lang)}
                style={{
                  flex: 1,
                  padding: '7px 10px',
                  fontSize: '0.8rem',
                  fontWeight: cartLang === lang ? 700 : 500,
                  borderRadius: '999px',
                  border: 'none',
                  cursor: 'pointer',
                  background: cartLang === lang ? '#3e5343' : 'transparent',
                  color: cartLang === lang ? '#FFFFFF' : 'var(--mist-beige)',
                  transition: 'all 0.15s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <FaGlobe size={14} aria-hidden="true" />
                <span>{LANG_NAMES[lang] || lang.toUpperCase()}</span>
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="cart-drawer__body" style={{ flex: 1, overflowY: 'auto' }}>
          {cart.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon"><GiSushis aria-hidden="true" /></div>
              <p style={{ fontSize: '1rem', color: 'var(--color-brand-light)', marginBottom: '4px', fontWeight: 600 }}>
                {l('empty')}
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--mist-beige)' }}>
                {l('emptyHint')}
              </p>

              {/* Show saved address if customer visits empty cart */}
              {hasValidDeliveryAddress && (
                <div style={{
                  marginTop: '20px',
                  padding: '14px',
                  background: 'rgba(246, 241, 232, 0.04)',
                  border: '1px solid rgba(246, 241, 232, 0.12)',
                  borderRadius: '12px',
                  textAlign: isRtl ? 'right' : 'left',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '5px' }}>
                    <FaLocationDot size={14} style={{ color: 'var(--mist-beige)', flexShrink: 0 }} aria-hidden="true" />
                    <strong style={{ fontSize: '0.86rem', color: 'var(--color-brand-light)' }}>
                      {l('addressTitle')}
                    </strong>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--mist-beige)', lineHeight: 1.4 }}>
                    {streetDetails?.name && <div style={{ color: '#fff', fontWeight: 600 }}>{streetDetails.name}</div>}
                    <div>{[validationState?.neighborhoodName, districtId, 'İstanbul'].filter(Boolean).join(', ')}</div>
                    <div>{[streetDetails?.street, streetDetails?.buildingNo && `No: ${streetDetails.buildingNo}`].filter(Boolean).join(' ')}</div>
                    {streetDetails?.note && <div style={{ opacity: 0.8, fontSize: '0.76rem' }}>{streetDetails.note}</div>}
                  </div>
                </div>
              )}
            </div>
          ) : (
            cart.map(({ item, quantity }) => {
              const primaryName = getItemName(item, cartLang);
              const secondaryName = cartLang !== lang ? getItemName(item, lang) : (cartLang !== 'tr' ? getItemName(item, 'tr') : null);
              const hasImg = item.image && !item.image?.includes('placeholder');

              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-item__img">
                    {hasImg ? (
                      <Image src={item.image} alt={primaryName} width={64} height={64} style={{ objectFit: 'contain' }} />
                    ) : (
                      <div style={{
                        width: '100%', height: '100%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'rgba(246, 241, 232, 0.08)', fontSize: '1.4rem', color: 'var(--color-brand-primary)'
                      }}><GiSushis aria-hidden="true" /></div>
                    )}
                  </div>
                  <div className="cart-item__info">
                    <span className="cart-item__name" style={{ fontWeight: 600, color: 'var(--color-brand-light)' }}>
                      {primaryName}
                    </span>

                    {secondaryName && secondaryName !== primaryName && (
                      <span style={{ fontSize: '0.78rem', color: 'var(--mist-beige)', opacity: 0.75, display: 'block', marginTop: '1px' }}>
                        {secondaryName}
                      </span>
                    )}

                    <span className="cart-item__price">{formatPrice(item.price * quantity)}</span>
                    <div className="cart-item__actions">
                      <div className="cart-item__controls">
                        <button type="button" className="cart-item__qty-btn" onClick={() => removeFromCart(item.id)} aria-label="Decrease">−</button>
                        <span className="cart-item__qty">{quantity}</span>
                        <button type="button" className="cart-item__qty-btn" onClick={() => addToCart(item, 1)} aria-label="Increase">+</button>
                      </div>
                      <button type="button" className="cart-item__remove" onClick={() => deleteItem(item.id)}>
                        {l('remove')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="cart-drawer__footer" style={{ paddingBottom: 'calc(20px + env(safe-area-inset-bottom, 0px))' }}>
            
            {/* ── 1. Selected Branch Indicator / Prompt ── */}
            <div className="cart-drawer__panel">
            <div className="cart-drawer__branch-section">
              {selectedBranch ? (
                <div
                  style={{
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span style={{
                      width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                      background: 'rgba(246, 241, 232, 0.06)', color: 'var(--mist-beige)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <FaLocationDot size={15} aria-hidden="true" />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-brand-light)' }}>
                        {selectedBranch[`name_${lang}`] || selectedBranch.name_tr}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--mist-beige)', marginTop: '1px' }}>
                        {selectedBranch[`badge_${lang}`] || selectedBranch.badge_tr}
                        {selectedBranch.type === 'delivery-only' && ' • (Sadece Paket Servis)'}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBranchModal()}
                    style={{
                      background: 'rgba(246, 241, 232, 0.06)',
                      border: '1px solid rgba(246, 241, 232, 0.22)',
                      color: 'var(--color-brand-light)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      borderRadius: '999px',
                      padding: '6px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      flexShrink: 0,
                    }}
                  >
                    <FaPen size={10} aria-hidden="true" />
                    {l('branchChange')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => openBranchModal()}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: '8px',
                    padding: '12px 14px',
                    background: 'transparent',
                    border: 'none',
                    color: '#ffd166',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <FaLocationDot size={14} aria-hidden="true" />
                  <span>{l('branchSelectPrompt')}</span>
                </button>
              )}
            </div>

            {/* ── 2. Compact Delivery Address Card ── */}
            <div className="cart-drawer__address-section">
              {hasValidDeliveryAddress ? (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span style={{
                      width: '36px', height: '36px', borderRadius: '10px', flexShrink: 0,
                      background: 'rgba(246, 241, 232, 0.06)', color: 'var(--mist-beige)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <FaLocationDot size={15} aria-hidden="true" />
                    </span>
                    <div style={{ minWidth: 0, fontSize: '0.8rem', lineHeight: 1.35 }}>
                      <div style={{ fontWeight: 700, color: 'var(--color-brand-light)', fontSize: '0.86rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {validationState?.neighborhoodName || districtId}
                      </div>
                      <div style={{ color: 'var(--mist-beige)', fontSize: '0.74rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {streetDetails?.street} No: {streetDetails?.buildingNo}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddressModalOpen(true)}
                    style={{
                      background: 'rgba(246, 241, 232, 0.06)',
                      border: '1px solid rgba(246, 241, 232, 0.22)',
                      color: 'var(--color-brand-light)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      borderRadius: '999px',
                      padding: '6px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      flexShrink: 0,
                    }}
                  >
                    <FaPen size={10} aria-hidden="true" />
                    {l('addressEdit')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(true)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: '8px',
                    padding: '12px 14px',
                    background: 'transparent',
                    border: 'none',
                    color: '#ffd166',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <FaLocationDot size={14} aria-hidden="true" />
                  <span>{l('addressAddPrompt')}</span>
                </button>
              )}
            </div>

            {/* ── 3. Payment Method Options (side by side, both selectable) ── */}
            <div className="cart-drawer__payment">
              <div style={{ display: 'flex', gap: '10px', padding: '11px 14px' }}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  aria-pressed={paymentMethod === 'cash'}
                  style={{
                    flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '7px',
                    padding: '7px 9px', borderRadius: '10px', cursor: 'pointer', textAlign: 'start',
                    fontFamily: 'inherit', position: 'relative',
                    background: paymentMethod === 'cash' ? 'rgba(246, 241, 232, 0.06)' : 'transparent',
                    border: paymentMethod === 'cash' ? '1px solid rgba(246, 241, 232, 0.22)' : '1px solid rgba(246, 241, 232, 0.08)',
                  }}
                >
                  <span style={{
                    width: '30px', height: '30px', borderRadius: '8px', flexShrink: 0,
                    background: 'rgba(246, 241, 232, 0.06)', color: 'var(--mist-beige)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <FaMoneyBillWave size={14} aria-hidden="true" />
                  </span>
                  <span style={{
                    flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    fontSize: '0.78rem',
                    color: paymentMethod === 'cash' ? 'var(--color-brand-light)' : 'var(--mist-beige)',
                    fontWeight: paymentMethod === 'cash' ? 600 : 500,
                  }}>
                    {cartLang === 'ar' ? '💵 الدفع نقدًا عند الاستلام' :
                     cartLang === 'en' ? '💵 Cash on Delivery' :
                     cartLang === 'ru' ? '💵 Оплата наличными' :
                     cartLang === 'zh' ? '💵 货到现金付款' :
                     '💵 Kapıda Nakit'}
                  </span>
                  {paymentMethod === 'cash' && (
                    <span style={{
                      position: 'absolute', top: '-6px', insetInlineEnd: '8px', zIndex: 1, pointerEvents: 'none',
                      fontSize: '0.62rem', fontWeight: 700, lineHeight: 1.4,
                      backgroundColor: '#1d1a16', color: 'var(--mist-beige)',
                      border: '1px solid rgba(246, 241, 232, 0.22)',
                      padding: '1px 7px', borderRadius: '999px',
                    }}>
                      {cartLang === 'ar' ? 'متاح' :
                       cartLang === 'en' ? 'Active' :
                       cartLang === 'ru' ? 'Активно' :
                       cartLang === 'zh' ? '支持' :
                       'Aktif'}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  aria-pressed={paymentMethod === 'card'}
                  style={{
                    flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '7px',
                    padding: '7px 9px', borderRadius: '10px', cursor: 'pointer', textAlign: 'start',
                    fontFamily: 'inherit', position: 'relative',
                    background: paymentMethod === 'card' ? 'rgba(246, 241, 232, 0.06)' : 'transparent',
                    border: paymentMethod === 'card' ? '1px solid rgba(246, 241, 232, 0.22)' : '1px solid rgba(246, 241, 232, 0.08)',
                  }}
                >
                  <span style={{
                    width: '30px', height: '30px', borderRadius: '8px', flexShrink: 0,
                    background: 'rgba(246, 241, 232, 0.06)', color: 'var(--mist-beige)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <FaCreditCard size={14} aria-hidden="true" />
                  </span>
                  <span style={{
                    flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    fontSize: '0.78rem',
                    color: paymentMethod === 'card' ? 'var(--color-brand-light)' : 'var(--mist-beige)',
                    fontWeight: paymentMethod === 'card' ? 600 : 500,
                  }}>
                    {cartLang === 'ar' ? '💳 الدفع بالبطاقة عند الاستلام' :
                     cartLang === 'en' ? '💳 Card on Delivery' :
                     cartLang === 'ru' ? '💳 Оплата картой' :
                     cartLang === 'zh' ? '💳 货到刷卡付款' :
                     '💳 Kapıda Kart'}
                  </span>
                  {paymentMethod === 'card' && (
                    <span style={{
                      position: 'absolute', top: '-6px', insetInlineEnd: '8px', zIndex: 1, pointerEvents: 'none',
                      fontSize: '0.62rem', fontWeight: 700, lineHeight: 1.4,
                      backgroundColor: '#1d1a16', color: 'var(--mist-beige)',
                      border: '1px solid rgba(246, 241, 232, 0.22)',
                      padding: '1px 7px', borderRadius: '999px',
                    }}>
                      {cartLang === 'ar' ? 'متاح' :
                       cartLang === 'en' ? 'Active' :
                       cartLang === 'ru' ? 'Активно' :
                       cartLang === 'zh' ? '支持' :
                       'Aktif'}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Totals: delivery fee + grand total in one block */}
            <div
              className="cart-drawer__order-total"
              style={{
                padding: '12px 14px',
              }}
            >
              <div
                className="cart-drawer__delivery-row"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.84rem',
                  paddingBottom: '10px',
                  marginBottom: '10px',
                  borderBottom: '1px solid rgba(246, 241, 232, 0.09)',
                }}
              >
                <span style={{ color: 'var(--mist-beige)' }}>
                  {cartLang === 'ar' ? 'رسوم التوصيل:' :
                   cartLang === 'en' ? 'Delivery Fee:' :
                   cartLang === 'ru' ? 'Стоимость доставки:' :
                   cartLang === 'zh' ? '配送费:' :
                   'Teslimat Ücreti:'}
                </span>
                <span style={{ color: 'var(--color-brand-light)', fontWeight: 700 }}>
                  {cartLang === 'ar' ? 'مجاني (0 ₺)' :
                   cartLang === 'en' ? 'FREE (0 ₺)' :
                   cartLang === 'ru' ? 'БЕСПЛАТНО (0 ₺)' :
                   cartLang === 'zh' ? '免费 (0 ₺)' :
                   'ÜCRETSİZ (0 ₺)'}
                </span>
              </div>
              <div className="cart-drawer__subtotal" style={{ margin: 0 }}>
                <span className="cart-drawer__subtotal-label">{l('subtotal')}</span>
                <span className="cart-drawer__subtotal-value">{formatPrice(cartSubtotal)}</span>
              </div>
              <span className="cart-drawer__delivery-summary">
                {cartLang === 'ar' ? 'التوصيل مجاني' : cartLang === 'en' ? 'Free delivery' : cartLang === 'ru' ? 'Бесплатная доставка' : cartLang === 'zh' ? '免费配送' : 'Ücretsiz teslimat'}
              </span>
            </div>
            </div>

            {/* KVKK / Privacy Notice Link: fine print directly above the order button */}
            <div
              className="cart-drawer__privacy"
              style={{
                fontSize: '0.68rem',
                color: 'var(--mist-beige)',
                lineHeight: 1.35,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '6px',
                opacity: 0.88,
                padding: '0 2px',
              }}
            >
              <FaShieldHalved size={12} style={{ color: 'var(--mist-beige)', flexShrink: 0, marginTop: '1px' }} />
              <div>
                <span>{l('kvkkNotice')} </span>
                <button
                  type="button"
                  onClick={() => setIsKvkkOpen(true)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-brand-light)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '2px',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: 'inherit',
                    fontWeight: 600,
                  }}
                >
                  {l('kvkkLink')}
                </button>
              </div>
            </div>

            {/* Validation Notice Banner */}
            {checkoutNotice && (
              <div
                style={{
                  padding: '8px 12px',
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  borderRadius: '10px',
                  color: '#fca5a5',
                  fontSize: '0.82rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  lineHeight: 1.35,
                }}
              >
                <FaTriangleExclamation size={14} style={{ flexShrink: 0, color: '#ef4444' }} />
                <span>{checkoutNotice}</span>
              </div>
            )}

            {/* WhatsApp Checkout Button */}
            <button
              type="button"
              onClick={handleCheckoutClick}
              className="cart-drawer__checkout"
              style={{
                width: '100%',
                cursor: 'pointer',
                border: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                padding: '14px',
                borderRadius: '12px',
                background: cartSubtotal < minDeliveryTl ? '#4b5563' : '#25D366',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.98rem',
                boxShadow: cartSubtotal < minDeliveryTl ? 'none' : '0 4px 14px rgba(37, 211, 102, 0.28)',
                opacity: cartSubtotal < minDeliveryTl ? 0.75 : 1,
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaWhatsapp size={19} aria-hidden="true" />
                {l('checkout')}
              </span>
              {!selectedBranch ? (
                <span style={{ fontSize: '0.72rem', opacity: 0.95, color: '#fef08a' }}>
                  <FaTriangleExclamation aria-hidden="true" /> {l('branchSelectPrompt')}
                </span>
              ) : !hasValidDeliveryAddress ? (
                <span style={{ fontSize: '0.72rem', opacity: 0.95, color: '#fef08a' }}>
                  <FaTriangleExclamation aria-hidden="true" /> {l('addressRequiredNotice')}
                </span>
              ) : (
                <span style={{ fontSize: '0.72rem', opacity: 0.95 }}>
                  <FaLocationDot style={{ color: '#ffffff' }} aria-hidden="true" /> {selectedBranch[`name_${cartLang}`] || selectedBranch.name_tr} ({selectedBranch.phone})
                </span>
              )}
            </button>

            {!isMinDeliveryReached && (
              <p className="cart-drawer__min-notice">
                {l('minNotice')}
                <span style={{ display: 'block', fontSize: '0.76rem', color: '#ffd166', marginTop: '2px' }}>
                  {cartLang === 'ar' ? `أضف بقيمة ${formatPrice(minDeliveryTl - cartSubtotal)} للوصول للحد الأدنى (500 ₺)` :
                   cartLang === 'en' ? `Add ${formatPrice(minDeliveryTl - cartSubtotal)} more to reach minimum (500 ₺)` :
                   cartLang === 'ru' ? `Добавьте еще ${formatPrice(minDeliveryTl - cartSubtotal)} до минимума (500 ₺)` :
                   cartLang === 'zh' ? `还需添加 ${formatPrice(minDeliveryTl - cartSubtotal)} 达到起送额 (500 ₺)` :
                   `Minimum 500 ₺ için ${formatPrice(minDeliveryTl - cartSubtotal)} daha ekleyin`}
                </span>
              </p>
            )}
          </div>
        )}
      </aside>

      {/* KVKK Modal */}
      <KVKKModal isOpen={isKvkkOpen} onClose={() => setIsKvkkOpen(false)} />

      {/* Delivery Address Modal */}
      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        lang={cartLang}
      />
    </>
  );
}
