export type ContactConfig = {
  commercial: boolean;
  whatsapp: boolean;
  phone: string;
  consultant: string;
  privacyApproved: boolean;
};
export function whatsappUrl(
  config: ContactConfig,
  product?: string,
): string | null {
  if (
    !config.commercial ||
    !config.whatsapp ||
    !config.privacyApproved ||
    !config.consultant.trim()
  )
    return null;
  const phone = config.phone.replace(/[\s()+-]/g, '');
  if (!/^51\d{9}$/.test(phone)) return null;
  const safeProduct = product?.replace(/[\r\n]/g, ' ').slice(0, 80);
  const message = safeProduct
    ? `Hola, vi ${safeProduct} en su página. Quiero consultar el precio vigente, la disponibilidad y cómo puedo recibirlo.`
    : 'Hola, me interesa conocer la oportunidad de negocio como consultor independiente de Immunotec. ¿Podrían brindarme información sobre cómo empezar, los beneficios y los requisitos?';
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
export function officialUrl(enabled: boolean, url: string): string | null {
  if (!enabled) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' &&
      parsed.hostname === 'www.immunotec.com' &&
      !parsed.username &&
      !parsed.password
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}
