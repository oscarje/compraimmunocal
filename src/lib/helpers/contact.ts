export function whatsappUrl(message: string): string {
  return `https://wa.me/51943205979?text=${encodeURIComponent(message)}`;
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
