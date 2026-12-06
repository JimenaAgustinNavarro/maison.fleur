export const SITE_CONFIG = {
  name: "Maison Fleur",
  tagline: "Flores eternas de chenille hechas a mano con amor.",
  whatsappNumber: "51974854000",
  whatsappDisplay: "+51 974 854 000",
  instagramHandle: "@maisonfleur",
  instagramUrl: "https://instagram.com/maisonfleur",
  defaultWhatsAppMessage:
    "Hola Maison Fleur, deseo consultar por sus flores eternas de chenille.",
} as const;

/**
 * Construye una URL de WhatsApp (`wa.me`) con mensaje codificado.
 * Si el mensaje es nulo, indefinido o solo espacios, usa `SITE_CONFIG.defaultWhatsAppMessage`.
 */
export function buildWhatsAppUrl(message?: string): string {
  const trimmed = message?.trim() ?? "";
  const finalMessage =
    trimmed.length > 0 ? trimmed : SITE_CONFIG.defaultWhatsAppMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(finalMessage)}`;
}

/**
 * Formatea un monto numérico en soles peruanos con 2 decimales fijos (`S/. XX.XX`).
 * Retorna `S/. 0.00` para valores negativos o no finitos.
 */
export function formatPenPrice(amount: number): string {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  return `S/. ${safeAmount.toFixed(2)}`;
}
