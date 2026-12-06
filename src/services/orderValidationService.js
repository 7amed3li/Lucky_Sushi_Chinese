import { menuItems } from '@/data/menuData';
import trProducts from '@/i18n/messages/tr/products.json';
import fallbackData from '@/data/deliveryZonesFallback.json';

/**
 * Validates cart items against current menu data to ensure fresh prices.
 * Returns { isFresh: boolean, updatedCart: Array, priceChanges: Array }
 */
export function validateCartPrices(cart) {
  let isFresh = true;
  const priceChanges = [];

  const updatedCart = cart.map((entry) => {
    const catalogItem = menuItems.find((m) => m.id === entry.item.id);
    if (!catalogItem) return entry;

    if (catalogItem.price !== entry.item.price) {
      isFresh = false;
      priceChanges.push({
        id: entry.item.id,
        name: catalogItem.name_tr || entry.item.name,
        oldPrice: entry.item.price,
        newPrice: catalogItem.price,
      });
      return {
        ...entry,
        item: {
          ...entry.item,
          price: catalogItem.price,
        },
      };
    }
    return entry;
  });

  return { isFresh, updatedCart, priceChanges };
}

/**
 * Builds the comprehensive WhatsApp order payload.
 */
export function buildWhatsAppOrderUrl({
  branch,
  cart,
  cartSubtotal,
  deliveryAddress,
  paymentMethod = 'Kapıda Nakit',
}) {
  const branchName = branch ? branch.name_tr : 'Alibeyköy (Merkez)';
  const branchBadge = branch?.badge_tr ? ` (${branch.badge_tr})` : '';

  let msg = `🍣 *Lucky Sushi & Chinese: Yeni Sipariş*\n`;
  msg += `📍 *Şube:* ${branchName}${branchBadge}\n\n`;
  msg += `📋 *Sipariş Kalemleri:*\n`;

  cart.forEach(({ item, quantity }) => {
    // Cart entries are persisted in localStorage, so older entries may not
    // contain the localized name fields. Resolve the current catalog record by
    // ID before building the customer-facing order message.
    const catalogItem = menuItems.find((menuItem) => menuItem.id === item.id);
    // Dish display names live ONLY in the products messages (menuData items
    // carry no name fields, so name_tr / name_en are undefined for almost
    // every dish and the old fallback ended at the internal SKU, e.g.
    // "sr-california-8"). The order message itself is Turkish, so the
    // Turkish products file is the right source; the old fallbacks stay
    // behind it for any id with no products entry.
    const trName =
      trProducts[item.id]?.name ||
      item.name_tr ||
      catalogItem?.name_tr ||
      item.name ||
      catalogItem?.name_en ||
      item.id;
    const itemTotal = (item.price * quantity).toFixed(0);
    msg += `• ${quantity}x ${trName}: ${itemTotal} ₺\n`;
  });

  msg += `\n💵 *Ara Toplam:* ${cartSubtotal.toFixed(0)} ₺`;
  msg += `\n🛵 *Teslimat Ücreti:* ÜCRETSİZ (0 ₺)`;
  msg += `\n💳 *Ödeme Yöntemi:* ${paymentMethod}`;
  msg += `\n💰 *Genel Toplam:* ${cartSubtotal.toFixed(0)} ₺\n`;

  if (deliveryAddress) {
    // The district arrives as a slug (CartDrawer stores districtId, e.g.
    // "sariyer"), while the neighborhood already arrives as a display name.
    // Resolve the slug to its Turkish display name so the WhatsApp message
    // shows "Sarıyer" instead of "sariyer"; unknown or already-display
    // values pass through unchanged.
    const districtRaw = deliveryAddress.district?.trim() || '';
    const districtKey = districtRaw.toLowerCase();
    const districtMatch = fallbackData.districts.find(
      (d) => d.id.toLowerCase() === districtKey || d.name_tr.toLowerCase() === districtKey,
    );
    const districtName = districtMatch ? districtMatch.name_tr : districtRaw;

    msg += `\n🏠 *Teslimat Adresi:*`;
    if (deliveryAddress.name?.trim()) msg += `\n• İsim: ${deliveryAddress.name.trim()}`;
    if (deliveryAddress.phone?.trim()) msg += `\n• Telefon: ${deliveryAddress.phone.trim()}`;
    msg += `\n• Şehir: İstanbul`;
    if (districtRaw) msg += `\n• İlçe: ${districtName}`;
    if (deliveryAddress.neighborhood?.trim()) msg += `\n• Mahalle: ${deliveryAddress.neighborhood.trim()}`;
    if (deliveryAddress.street?.trim()) msg += `\n• Cadde / Sokak: ${deliveryAddress.street.trim()}`;
    if (deliveryAddress.buildingNo?.trim()) msg += `\n• Bina No: ${deliveryAddress.buildingNo.trim()}`;
    if (deliveryAddress.floor?.trim()) msg += `\n• Kat: ${deliveryAddress.floor.trim()}`;
    if (deliveryAddress.apartmentNo?.trim()) msg += `\n• Daire: ${deliveryAddress.apartmentNo.trim()}`;
    if (deliveryAddress.note?.trim()) msg += `\n• Sipariş / Adres Notu: ${deliveryAddress.note.trim()}`;
  }

  const rawPhone = branch?.whatsapp || branch?.phone || '905314863404';
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
}
