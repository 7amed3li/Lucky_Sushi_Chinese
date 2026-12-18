/**
 * Lucky Sushi & Chinese — Single Source of Truth for Branches & Working Hours
 * 
 * Verified Reference Locations:
 * - Alibeyköy (Merkez): Dine-in, pickup and delivery. Main restaurant location.
 * - Zeytinburnu: Dedicated takeaway pickup and delivery location.
 * - Reşitpaşa (Sarıyer): Dedicated delivery kitchen covering Sarıyer and surrounding districts.
 */

export const branchesData = [
  {
    id: "alibeykoy",
    name_tr: "Alibeyköy (Merkez)",
    name_en: "Alibeyköy (Main Branch)",
    name_ar: "أليبي كوي (الفرع الرئيسي)",
    name_ru: "Алибейкёй (Главный филиал)",
    name_zh: "阿里贝科伊 (总店)",
    
    type: "restaurant", // Restoran, Gel-Al & Paket Servis
    allowDirections: true,
    allowDineIn: true,
    allowPickup: true,
    allowDelivery: true,
    
    badge_tr: "Restoran, Gel-Al & Paket Servis",
    badge_en: "Dine-in, Takeaway & Delivery",
    badge_ar: "مطعم وجلسات، استلام وتوصيل",
    badge_ru: "Ресторан, самовывоз и доставка",
    badge_zh: "堂食、自提与外送",
    
    desc_tr: "Geniş oturma alanı, masada servis, gel-al ve bölgeye hızlı paket servis.",
    desc_en: "Spacious dine-in seating, table service, takeaway pickup and fast local delivery.",
    desc_ar: "جلسات داخلية مريحة، خدمة طاولات، استلام مباشر وتوصيل سريع للمنطقة.",
    desc_ru: "Уютный зал, обслуживание за столиками, самовывоз и быстрая доставка.",
    desc_zh: "宽敞堂食坐席、堂食点餐服务、自提点及快捷外送。",
    
    address_tr: "Alibeyköy, Çırçır Cd. 25 A, 34060 Eyüpsultan/İstanbul",
    address_en: "Alibeyköy, Çırçır Cd. 25 A, 34060 Eyüpsultan/Istanbul",
    address_ar: "أليبي كوي، شارع تشيرتشير 25 أ، 34060 أيوب سلطان/إسطنبول",
    address_ru: "Алибейкёй, ул. Чырчыр 25 A, 34060 Эйюпсултан/Стамбул",
    address_zh: "伊斯坦布尔埃于普苏丹区阿里贝科伊 Çırçır街 25 A号 (34060)",
    address: "Alibeyköy, Çırçır Cd. 25 A, 34060 Eyüpsultan/İstanbul",
    
    phone: "+90 531 486 34 04",
    landline: "+90 212 427 60 97",
    whatsapp: "+90 531 486 34 04",
    phoneClean: "905314863404",
    landlineClean: "902124276097",
    map: "https://maps.app.goo.gl/FYJRC83umT6g6diYA",
    
    // Working hours (Closing hours are after midnight into the next day)
    // opens/closes feed the per-branch OpeningHoursSpecification in
    // src/lib/structuredData.js. Keep them in sync with hours_tr/en/ar/ru/zh.
    opens: "10:45",
    closes: "04:00",
    hours_tr: "10:45 - 04:00 (Ertesi gün) (Her gün)",
    hours_en: "10:45 AM - 04:00 AM (Next day) (Daily)",
    hours_ar: "10:45 صباحًا - 04:00 فجرًا (اليوم التالي) (يوميًا)",
    hours_ru: "10:45 - 04:00 (след. дня) (Ежедневно)",
    hours_zh: "10:45 - 次日04:00 (每天)",
    hoursShort: "10:45 - 04:00",
    
    coverage_tr: "Eyüpsultan, Gaziosmanpaşa, Kağıthane, Alibeyköy ve çevresi",
    coverage_en: "Eyüpsultan, Gaziosmanpaşa, Kağıthane, Alibeyköy & surroundings",
    coverage_ar: "أيوب سلطان، غازي عثمان باشا، كاغد خانه، أليبي كوي والمناطق المجاورة",
    coverage_ru: "Эйюпсултан, Газиосманпаша, Кягытхане, Алибейкёй и окрестности",
    coverage_zh: "埃于普苏丹、加济奥斯曼帕夏、卡厄特哈内及周边",
    
    image: "/images/floter.webp",
    imageType: "location",
  },
  {
    id: "zeytinburnu",
    name_tr: "Zeytinburnu",
    name_en: "Zeytinburnu",
    name_ar: "زيتون بورنو",
    name_ru: "Зейтинбурну",
    name_zh: "宰廷布尔努",
    
    type: "pickup-delivery", // Gel-Al & Paket Servis
    allowDirections: true,
    allowDineIn: false,
    allowPickup: true,
    allowDelivery: true,
    
    badge_tr: "Zeytinburnu Şubesi",
    badge_en: "Zeytinburnu Branch",
    badge_ar: "فرع زيتون بورنو",
    badge_ru: "Филиал Зейтинбурну",
    badge_zh: "宰廷布尔努分店",
    
    desc_tr: "Zeytinburnu ve çevresine hizmet veren şubemiz. Sipariş ve servis bilgisi WhatsApp üzerinden netleşir.",
    desc_en: "Our branch serving Zeytinburnu and surroundings. Order and service details are confirmed on WhatsApp.",
    desc_ar: "فرعنا الذي يخدم زيتون بورنو والمناطق المجاورة. تفاصيل الطلب والخدمة تؤكد عبر واتساب.",
    desc_ru: "Наш филиал для района Зейтинбурну и окрестностей. Детали заказа и обслуживания уточняются в WhatsApp.",
    desc_zh: "服务宰廷布尔努及周边地区的分店。订单与服务详情通过WhatsApp确认。",
    
    address_tr: "Prof. Dr. Turan Güneş Cd. 57G, Sümer, 34025 Zeytinburnu, İstanbul",
    address_en: "Prof. Dr. Turan Güneş Cd. 57G, Sümer, 34025 Zeytinburnu, Istanbul",
    address_ar: "شارع البروفيسور توران غونيش 57G، سومر، 34025 زيتون بورنو، إسطنبول",
    address_ru: "Prof. Dr. Turan Güneş Cd. 57G, Sümer, 34025 Zeytinburnu, Стамбул",
    address_zh: "Prof. Dr. Turan Güneş Cd. 57G，Sümer，34025 Zeytinburnu，伊斯坦布尔",
    address: "Prof. Dr. Turan Güneş Cd. 57G, Sümer, 34025 Zeytinburnu, İstanbul",
    
    phone: "+90 544 217 98 57",
    whatsapp: "+90 544 217 98 57",
    phoneClean: "905442179857",
    map: "https://www.google.com/maps/search/?api=1&query=Lucky+Sushi+Zeytinburnu,+S%C3%BCmer,+Prof.+Dr.+Turan+G%C3%BCne%C5%9F+Cd.+57G,+34025+Zeytinburnu/%C4%B0stanbul",
    
    // Working hours (Closing hours are after midnight into the next day)
    // opens/closes feed the per-branch OpeningHoursSpecification in
    // src/lib/structuredData.js. Keep them in sync with hours_tr/en/ar/ru/zh.
    opens: "11:00",
    closes: "03:00",
    hours_tr: "11:00 - 03:00 (Ertesi gün) (Her gün)",
    hours_en: "11:00 AM - 03:00 AM (Next day) (Daily)",
    hours_ar: "11:00 صباحًا - 03:00 فجرًا (اليوم التالي) (يوميًا)",
    hours_ru: "11:00 - 03:00 (след. дня) (Ежедневно)",
    hours_zh: "11:00 - 次日03:00 (每天)",
    hoursShort: "11:00 - 03:00",
    
    coverage_tr: "Zeytinburnu, Bakırköy, Fatih, Topkapı ve çevresi",
    coverage_en: "Zeytinburnu, Bakırköy, Fatih, Topkapı & surroundings",
    coverage_ar: "زيتون بورنو، باكركوي، الفاتح، توبكابي والمناطق المجاورة",
    coverage_ru: "Зейтинбурну, Бакыркёй, Фатих, Топкапы и окрестности",
    coverage_zh: "宰廷布尔努、巴克尔柯伊、法蒂赫、托普卡帕及周边",
    
    image: "/images/bento-1.webp",
    imageType: "menu-dish",
  },
  {
    id: "resitpasa",
    name_tr: "Reşitpaşa (Sarıyer)",
    name_en: "Reşitpaşa (Sarıyer)",
    name_ar: "ريشيت باشا (ساريير)",
    name_ru: "Решитпаша (Сарыер)",
    name_zh: "赖希特帕夏 (萨勒耶尔)",
    
    type: "delivery-only", // Sadece Paket Servis Mutfak
    allowDirections: true, // Direction & location on map enabled
    allowDineIn: false,
    allowPickup: false,
    allowDelivery: true,
    
    badge_tr: "Sadece Paket Servis (Mutfak)",
    badge_en: "Delivery Kitchen Only (No Dine-In)",
    badge_ar: "مطبخ توصيل فقط (بدون صالة جلوس)",
    badge_ru: "Только доставка (Кухня без зала)",
    badge_zh: "仅限外送厨房 (无堂食与自提)",
    
    desc_tr: "Sarıyer ve Reşitpaşa çevresine hızlı teslimat sağlayan özel paket servis mutfağımız. (Oturma ve gel-al servisi yoktur)",
    desc_en: "Dedicated cloud kitchen providing fast delivery of fresh sushi across Sarıyer and surroundings. (No dine-in or pickup)",
    desc_ar: "مطبخنا المتخصص لتغطية ساريير وريشيت باشا بتوصيل سريع ومباشر (لا توجد صالة جلوس أو استلام مباشر).",
    desc_ru: "Специализированная кухня для быстрой доставки суши и горячих блюд по району Сарыер. (Без посадки и самовывоза)",
    desc_zh: "专为萨勒耶尔及周边区域提供高效外送的专属厨房。(无堂食与自提)",
    
    address_tr: "Doğanevler Cd. No:69, Reşitpaşa, 34467 Sarıyer, İstanbul",
    address_en: "Doğanevler Cd. No:69, Reşitpaşa, 34467 Sarıyer, Istanbul",
    address_ar: "شارع دوغان إفلر رقم 69، ريشيت باشا، 34467 ساريير، إسطنبول",
    address_ru: "Doğanevler Cd. No:69, Reşitpaşa, 34467 Sarıyer, Стамбул",
    address_zh: "Doğanevler Cd. No:69，Reşitpaşa，34467 Sarıyer，伊斯坦布尔",
    address: "Doğanevler Cd. No:69, Reşitpaşa, 34467 Sarıyer, İstanbul",
    
    phone: "+90 555 995 34 04",
    whatsapp: "+90 555 995 34 04",
    phoneClean: "905559953404",
    map: "https://www.google.com/maps/search/?api=1&query=Lucky+sushi+Re%C5%9Fitpa%C5%9Fa,+Re%C5%9Fitpa%C5%9Fa,+Do%C4%9Fanevler+Cd.+No:69,+34467+Sar%C4%B1yer/%C4%B0stanbul",
    
    // Working hours (Closing hours are after midnight into the next day)
    // opens/closes feed the per-branch OpeningHoursSpecification in
    // src/lib/structuredData.js. Keep them in sync with hours_tr/en/ar/ru/zh.
    opens: "11:00",
    closes: "03:00",
    hours_tr: "11:00 - 03:00 (Ertesi gün) (Her gün)",
    hours_en: "11:00 AM - 03:00 AM (Next day) (Daily)",
    hours_ar: "11:00 صباحًا - 03:00 فجرًا (اليوم التالي) (يوميًا)",
    hours_ru: "11:00 - 03:00 (след. дня) (Ежедневно)",
    hours_zh: "11:00 - 次日03:00 (每天)",
    hoursShort: "11:00 - 03:00",
    
    coverage_tr: "Sarıyer, Reşitpaşa, Maslak, İstinye, Beşiktaş ve çevresi",
    coverage_en: "Sarıyer, Reşitpaşa, Maslak, İstinye, Beşiktaş & surroundings",
    coverage_ar: "ساريير، ريشيت باشا، مسلك، إستينيا، بشكتاش والمناطق المجاورة",
    coverage_ru: "Сарыер, Решитпаша, Маслак, Истинье, Бешикташ и окрестности",
    coverage_zh: "萨勒耶尔、赖希特帕夏、马斯拉克、伊斯廷耶、贝西克塔什及周边",
    
    image: "/images/lucky-set.webp",
    imageType: "menu-dish",
  },
];

export const DEFAULT_BRANCH_ID = "alibeykoy";

export function getBranchById(id) {
  return branchesData.find((b) => b.id === id) || null;
}
