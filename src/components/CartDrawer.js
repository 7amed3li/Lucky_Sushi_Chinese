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
import KVKKModal from '@/components/KVKKModal';
import { FaShieldHalved, FaLocationDot, FaHouse, FaTriangleExclamation, FaGlobe, FaClipboardList, FaWhatsapp, FaMoneyBillWave, FaCreditCard, FaCheck, FaTrashCan } from 'react-icons/fa6';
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
  const [cartLang, setCartLang] = useState(lang || 'tr');
  useEffect(() => { if (isCartOpen) setCartLang(lang || 'tr'); }, [isCartOpen, lang]);
  useEffect(() => { const onKey=(e)=>{if(e.key==='Escape')setIsCartOpen(false)}; if(isCartOpen)window.addEventListener('keydown',onKey); return ()=>window.removeEventListener('keydown',onKey); }, [isCartOpen, setIsCartOpen]);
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
  const [step, setStep] = useState(1);
  useEffect(() => { if (isCartOpen) setStep(1); }, [isCartOpen]);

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
    // New labels for the warm sheet design (existing strings above are untouched)
    itemsUnit: { tr: 'ürün', en: 'items', ar: 'منتج', ru: 'товара', zh: '件' },
    progressDone: {
      tr: 'Minimum tutar tamamlandı',
      en: 'Minimum order reached',
      ar: 'تم الوصول إلى الحد الأدنى للطلب',
      ru: 'Минимальная сумма заказа достигнута',
      zh: '已达到最低起送金额',
    },
    freeDelivery: {
      tr: 'Ücretsiz teslimat',
      en: 'Free delivery',
      ar: 'التوصيل مجاني',
      ru: 'Бесплатная доставка',
      zh: '免费配送',
    },
    deliveryLabel: { tr: 'Teslimat', en: 'Delivery', ar: 'التوصيل', ru: 'Доставка', zh: '配送' },
    freeLabel: { tr: 'Ücretsiz', en: 'Free', ar: 'مجاني', ru: 'Бесплатно', zh: '免费' },
    kvkkShort: {
      tr: 'Verileriniz yalnızca teslimat için kullanılır.',
      en: 'Your data is used only for delivery.',
      ar: 'تُستخدم بياناتكم لتوصيل الطلب فقط.',
      ru: 'Ваши данные используются только для доставки.',
      zh: '您的信息仅用于配送。',
    },
    kvkkLinkShort: {
      tr: 'Aydınlatma Metni',
      en: 'Privacy Notice',
      ar: 'إشعار الخصوصية',
      ru: 'Уведомление о конфиденциальности',
      zh: '隐私声明',
    },
    payCash: {
      tr: 'Kapıda Nakit',
      en: 'Cash on Delivery',
      ar: 'الدفع نقدًا عند الاستلام',
      ru: 'Оплата наличными',
      zh: '货到现金付款',
    },
    payCard: {
      tr: 'Kapıda Kart',
      en: 'Card on Delivery',
      ar: 'الدفع بالبطاقة عند الاستلام',
      ru: 'Оплата картой',
      zh: '货到刷卡付款',
    },
    stepCart: { tr: 'Sepetim', en: 'My Cart', ar: 'سلتي', ru: 'Корзина', zh: '购物车' },
    stepDelivery: { tr: 'Teslimat', en: 'Delivery', ar: 'التوصيل والدفع', ru: 'Доставка', zh: '配送' },
    stepSummary: { tr: 'Özet', en: 'Summary', ar: 'ملخص الطلب', ru: 'Итог', zh: '订单摘要' },
    continueBtn: { tr: 'Devam Et', en: 'Continue', ar: 'متابعة', ru: 'Продолжить', zh: '继续' },
    backBtn: { tr: 'Geri', en: 'Back', ar: 'رجوع', ru: 'Назад', zh: '返回' },
    reviewBtn: { tr: 'Siparişi Gözden Geçir', en: 'Review Order', ar: 'مراجعة الطلب', ru: 'Проверить заказ', zh: '确认订单' },
  };

  const l = (key) => labels[key]?.[cartLang] || labels[key]?.tr || '';

  // Minimum progress note while the minimum is not yet reached (same wording as before)
  const progressRemainingText = () => {
    const remaining = formatPrice(minDeliveryTl - cartSubtotal);
    return cartLang === 'ar' ? `أضف بقيمة ${remaining} للوصول للحد الأدنى (500 ₺)` :
      cartLang === 'en' ? `Add ${remaining} more to reach minimum (500 ₺)` :
      cartLang === 'ru' ? `Добавьте еще ${remaining} до минимума (500 ₺)` :
      cartLang === 'zh' ? `还需添加 ${remaining} 达到起送额 (500 ₺)` :
      `Minimum 500 ₺ için ${remaining} daha ekleyin`;
  };

  // Quiet caption under the order button: where the order will be sent
  const captionReadyText = () => {
    const branchName = selectedBranch[`name_${cartLang}`] || selectedBranch.name_tr;
    const phone = selectedBranch.phone;
    return cartLang === 'ar' ? `سيتم إرسال طلبك إلى خط واتساب ${branchName} · ${phone}` :
      cartLang === 'en' ? `Your order will be sent to the ${branchName} WhatsApp line · ${phone}` :
      cartLang === 'ru' ? `Заказ будет отправлен на линию WhatsApp ${branchName} · ${phone}` :
      cartLang === 'zh' ? `订单将发送至 ${branchName} 的 WhatsApp · ${phone}` :
      `Sipariş, ${branchName} WhatsApp hattına gönderilir · ${phone}`;
  };

  // Get product name in specified language
  const getItemName = (item, targetLang) => {
    const catalog = CATALOGS[targetLang];
    if (catalog && catalog[item.id]?.name) {
      return catalog[item.id].name;
    }
    return item[`name_${targetLang}`] || item.name_tr || item.name_en || item.name || '';
  };

  // Get product description in specified language (same catalog as the names)
  const getItemDesc = (item, targetLang) => {
    const catalog = CATALOGS[targetLang];
    if (catalog && catalog[item.id]?.description) {
      return catalog[item.id].description;
    }
    return item[`description_${targetLang}`] || '';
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
      paymentMethod: paymentMethod === 'card' ? ({tr:'Kapıda Kart',en:'Card on delivery',ar:'بطاقة عند الاستلام',ru:'Картой при получении',zh:'货到刷卡'}[cartLang]) : ({tr:'Kapıda Nakit',en:'Cash on delivery',ar:'نقدًا عند الاستلام',ru:'Наличными при получении',zh:'货到现金'}[cartLang]),
      lang: cartLang,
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

      {/* Drawer / bottom sheet */}
      <aside
        className={`cart-drawer${isCartOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={l('title')}
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Drag handle (mobile sheet) */}
        <div className="cart-drawer__handle" aria-hidden="true" />

        {/* Waiter banner: belongs to Garson Modu, shown only on non-TR sites */}
        {lang !== 'tr' && (
          <div className="cart-drawer__banner">
            <FaClipboardList size={11} style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>{l('banner')}</span>
          </div>
        )}

        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">
            {l('title')}
            {cartCount > 0 && (
              <span className="cart-drawer__count"> · {cartCount} {l('itemsUnit')}</span>
            )}
          </h2>
          <div className="cart-drawer__header-actions">
            {cart.length > 0 && (
              <button type="button" className="cart-drawer__clear" onClick={clearCart}>
                {l('clear')}
              </button>
            )}
            <button
              type="button"
              className="cart-drawer__close"
              onClick={() => setIsCartOpen(false)}
              aria-label={tUI('cart_close_aria') || 'Close cart'}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Instant Language Switcher (No Reload) */}
        {lang !== 'tr' && (
          <div className="cart-drawer__lang">
            <div className="cart-drawer__lang-pill">
              <button
                type="button"
                className={cartLang === 'tr' ? 'active' : ''}
                onClick={() => setCartLang('tr')}
              >
                <SvgFlag code="tr" size={15} />
                <span>{{ tr: 'Garson Modu', en: 'Waiter Mode (Turkish)', ar: 'وضع النادل (بالتركية)', ru: 'Режим официанта (турецкий)', zh: '服务员模式（土耳其语）' }[lang] || 'Waiter Mode (Turkish)'}</span>
              </button>

              <button
                type="button"
                className={cartLang === lang ? 'active' : ''}
                onClick={() => setCartLang(lang)}
              >
                <FaGlobe size={14} aria-hidden="true" />
                <span>{LANG_NAMES[lang] || lang.toUpperCase()}</span>
              </button>
            </div>
          </div>
        )}

        {/* Minimum delivery progress: the one and only place the minimum is stated */}
        {cart.length > 0 && (
          <div className="cart-drawer__minbar">
            <div className="cart-drawer__minbar-track">
              <div
                className={`cart-drawer__minbar-fill${isMinDeliveryReached ? ' done' : ''}`}
                style={{ width: `${Math.min((cartSubtotal / minDeliveryTl) * 100, 100)}%` }}
              />
            </div>
            <div className="cart-drawer__minbar-note">
              {isMinDeliveryReached ? (
                <>
                  <span className="cart-drawer__minbar-ok">
                    <FaCheck size={10} aria-hidden="true" />
                  </span>
                  <span>{l('progressDone')} · <strong>{l('freeDelivery')}</strong></span>
                </>
              ) : (
                <span>{progressRemainingText()}</span>
              )}
            </div>
          </div>
        )}

        {cart.length > 0 && (
          <ol className="cart-steps" aria-label="checkout steps">
            {[l('stepCart'), l('stepDelivery'), l('stepSummary')].map((label, i) => (
              <li key={label} className={step === i + 1 ? 'is-active' : step > i + 1 ? 'is-done' : ''}>
                <span className="cart-steps__dot">{step > i + 1 ? '✓' : i + 1}</span>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        )}

        {/* Body */}
        <div className="cart-drawer__body">
          {cart.length > 0 && step === 3 && (
            <div className="cart-summary">
              {cart.map(({ item, quantity }) => (
                <div key={item.id} className="cart-summary__row">
                  <span>{quantity} × {getItemName(item, cartLang)}</span>
                  <strong>{formatPrice(item.price * quantity)}</strong>
                </div>
              ))}
              <div className="cart-summary__meta">
                {selectedBranch && <p>{selectedBranch[`name_${lang}`] || selectedBranch.name_tr}</p>}
                {hasValidDeliveryAddress && <p>{validationState?.neighborhoodName || districtId} · {streetDetails?.street} No: {streetDetails?.buildingNo}</p>}
                <p>{paymentMethod === 'card' ? l('payCard') : l('payCash')}</p>
              </div>
            </div>
          )}
          {cart.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon"><GiSushis aria-hidden="true" /></div>
              <p className="cart-drawer__empty-title">
                {l('empty')}
              </p>
              <p className="cart-drawer__empty-hint">
                {l('emptyHint')}
              </p>
            </div>
          ) : step !== 1 ? null : (
            cart.map(({ item, quantity }) => {
              const primaryName = getItemName(item, cartLang);
              const secondaryName = cartLang !== lang ? getItemName(item, lang) : (cartLang !== 'tr' ? getItemName(item, 'tr') : null);
              const desc = getItemDesc(item, cartLang);
              const hasImg = item.image && !item.image?.includes('placeholder');

              return (
                <div key={item.id} className="cart-item">
                  <div className="cart-item__img">
                    {hasImg ? (
                      <Image src={item.image} alt={primaryName} width={70} height={70} />
                    ) : (
                      <div className="cart-item__img-placeholder"><GiSushis aria-hidden="true" /></div>
                    )}
                  </div>
                  <div className="cart-item__info">
                    <div className="cart-item__row1">
                      <span className="cart-item__name">
                        {primaryName}
                      </span>
                      <span className="cart-item__prices">
                        <span className="cart-item__price">{formatPrice(item.price * quantity)}</span>
                        {quantity > 1 && (
                          <span className="cart-item__unit">{formatPrice(item.price)}</span>
                        )}
                      </span>
                    </div>

                    {secondaryName && secondaryName !== primaryName && (
                      <span className="cart-item__secondary">
                        {secondaryName}
                      </span>
                    )}

                    {desc && (
                      <span className="cart-item__desc">{desc}</span>
                    )}

                    <div className="cart-item__actions">
                      <div className="cart-item__controls">
                        <button type="button" className="cart-item__qty-btn" onClick={() => removeFromCart(item.id)} aria-label={tUI('cart_decrease_aria') || 'Decrease quantity'}>−</button>
                        <span className="cart-item__qty">{quantity}</span>
                        <button type="button" className="cart-item__qty-btn" onClick={() => addToCart(item, 1)} aria-label={tUI('cart_increase_aria') || 'Increase quantity'}>+</button>
                      </div>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => deleteItem(item.id)}
                        aria-label={l('remove')}
                      >
                        <FaTrashCan size={15} aria-hidden="true" />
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
          <div className="cart-drawer__footer">

            {/* Step 2 panel: branch, address, payment */}
            {step === 2 && (<div className="cart-drawer__panel">

              {/* ── 1. Selected Branch Indicator / Prompt ── */}
              <div className="cart-drawer__branch-section">
                {selectedBranch ? (
                  <div className="cart-drawer__row">
                    <span className="cart-drawer__row-icon">
                      <FaLocationDot size={16} aria-hidden="true" />
                    </span>
                    <div className="cart-drawer__row-text">
                      <div className="cart-drawer__row-title">
                        {selectedBranch[`name_${lang}`] || selectedBranch.name_tr}
                      </div>
                      <div className="cart-drawer__row-sub">
                        {selectedBranch[`badge_${lang}`] || selectedBranch.badge_tr}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-drawer__row-change"
                      onClick={() => openBranchModal()}
                    >
                      {l('branchChange')}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="cart-drawer__row cart-drawer__row--prompt"
                    onClick={() => openBranchModal()}
                  >
                    <FaLocationDot size={15} aria-hidden="true" />
                    <span>{l('branchSelectPrompt')}</span>
                  </button>
                )}
              </div>

              {/* ── 2. Compact Delivery Address Card ── */}
              <div className="cart-drawer__address-section">
                {hasValidDeliveryAddress ? (
                  <div className="cart-drawer__row">
                    <span className="cart-drawer__row-icon">
                      <FaHouse size={15} aria-hidden="true" />
                    </span>
                    <div className="cart-drawer__row-text">
                      <div className="cart-drawer__row-title">
                        {validationState?.neighborhoodName || districtId}
                      </div>
                      <div className="cart-drawer__row-sub">
                        {streetDetails?.street} No: {streetDetails?.buildingNo}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-drawer__row-change"
                      onClick={() => setIsAddressModalOpen(true)}
                    >
                      {l('addressEdit')}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="cart-drawer__row cart-drawer__row--prompt"
                    onClick={() => setIsAddressModalOpen(true)}
                  >
                    <FaHouse size={15} aria-hidden="true" />
                    <span>{l('addressAddPrompt')}</span>
                  </button>
                )}
              </div>

              {/* ── 3. Payment Method Options (side by side, both selectable) ── */}
              <div className="cart-drawer__payment">
                <div className="cart-drawer__pay-pair">
                  <button
                    type="button"
                    className={`cart-drawer__pay-btn${paymentMethod === 'cash' ? ' is-selected' : ''}`}
                    onClick={() => setPaymentMethod('cash')}
                    aria-pressed={paymentMethod === 'cash'}
                  >
                    <FaMoneyBillWave size={16} aria-hidden="true" />
                    <span className="cart-drawer__pay-label">{l('payCash')}</span>
                    {paymentMethod === 'cash' && (
                      <span className="cart-drawer__pay-check">
                        <FaCheck size={12} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    className={`cart-drawer__pay-btn${paymentMethod === 'card' ? ' is-selected' : ''}`}
                    onClick={() => setPaymentMethod('card')}
                    aria-pressed={paymentMethod === 'card'}
                  >
                    <FaCreditCard size={16} aria-hidden="true" />
                    <span className="cart-drawer__pay-label">{l('payCard')}</span>
                    {paymentMethod === 'card' && (
                      <span className="cart-drawer__pay-check">
                        <FaCheck size={12} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>)}

            {step < 3 && (
              <>
                <div className="cart-drawer__subtotal">
                  <span className="cart-drawer__subtotal-label">{l('subtotal')}</span>
                  <span className="cart-drawer__subtotal-value">{formatPrice(cartSubtotal)}</span>
                </div>
                {checkoutNotice && step === 1 && (
                  <div className="cart-drawer__notice"><FaTriangleExclamation size={14} aria-hidden="true" /><span>{checkoutNotice}</span></div>
                )}
                <div className="cart-nav">
                  {step === 2 && <button type="button" className="cart-nav__back" onClick={() => setStep(1)}>{l('backBtn')}</button>}
                  <button type="button" className="cart-nav__next" onClick={() => {
                    setCheckoutNotice('');
                    if (step === 1) {
                      if (cartSubtotal < minDeliveryTl) { setCheckoutNotice(l('minNotice')); return; }
                      setStep(2);
                    } else {
                      if (!selectedBranch) { openBranchModal(); return; }
                      if (!hasValidDeliveryAddress) { setIsAddressModalOpen(true); return; }
                      setStep(3);
                    }
                  }}>{step === 1 ? l('continueBtn') : l('reviewBtn')} · {formatPrice(cartSubtotal)}</button>
                </div>
              </>
            )}
            {step === 3 && (<>
            {/* Totals: delivery fee merged in as one quiet line */}
            <div className="cart-drawer__totals">
              <div className="cart-drawer__fee-row">
                <span>{l('deliveryLabel')}</span>
                <strong>{l('freeLabel')}</strong>
              </div>
              <div className="cart-drawer__subtotal">
                <span className="cart-drawer__subtotal-label">{l('subtotal')}</span>
                <span className="cart-drawer__subtotal-value">{formatPrice(cartSubtotal)}</span>
              </div>
            </div>

            {/* KVKK / Privacy Notice: one line above the order button, full text in the modal */}
            <div className="cart-drawer__privacy">
              <FaShieldHalved size={12} aria-hidden="true" />
              <span>
                {l('kvkkShort')}{' '}
                <button
                  type="button"
                  onClick={() => setIsKvkkOpen(true)}
                >
                  {l('kvkkLinkShort')}
                </button>
              </span>
            </div>

            {/* Validation Notice Banner */}
            {checkoutNotice && (
              <div className="cart-drawer__notice">
                <FaTriangleExclamation size={14} aria-hidden="true" />
                <span>{checkoutNotice}</span>
              </div>
            )}

            {/* WhatsApp Checkout Button: the total rides inside the button */}
            <button
              type="button"
              onClick={handleCheckoutClick}
              className="cart-drawer__checkout"
            >
              <span className="cart-drawer__checkout-main">
                <FaWhatsapp size={20} aria-hidden="true" />
                {l('checkout')}
              </span>
              <span className="cart-drawer__checkout-total">{formatPrice(cartSubtotal)}</span>
            </button>

            {/* Quiet caption under the button: the single next step, or the destination */}
            <p className="cart-drawer__caption">
              {!selectedBranch
                ? l('branchSelectPrompt')
                : !hasValidDeliveryAddress
                  ? l('addressRequiredNotice')
                  : captionReadyText()}
            </p>
            <button type="button" className="cart-nav__back cart-nav__back--full" onClick={() => setStep(2)}>{l('backBtn')}</button>
            </>)}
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
