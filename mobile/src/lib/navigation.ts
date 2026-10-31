export const SITE_URL = (process.env.EXPO_PUBLIC_SITE_URL || 'https://www.pikipikimarket.com').replace(/\/$/, '');
export const SITE_ORIGIN = new URL(SITE_URL).origin;
if (!SITE_ORIGIN.startsWith('https://')) throw new Error('The storefront must use HTTPS.');
export type Section = 'home' | 'bikes' | 'spares' | 'admin';
export type Locale = 'en' | 'sw';
export function isStoreUrl(value: string) {
  try { return new URL(value).origin === SITE_ORIGIN; } catch { return false; }
}
export function isExternalUrl(value: string) {
  try { return ['https:', 'tel:', 'mailto:', 'whatsapp:', 'geo:'].includes(new URL(value).protocol); } catch { return false; }
}
export function sectionUrl(section: Section, locale: Locale) {
  return section === 'admin' ? `${SITE_URL}/admin` : `${SITE_URL}/${locale}${section === 'home' ? '' : `/${section}`}`;
}
export function readLocation(value: string): { section: Section; locale?: Locale } | null {
  if (!isStoreUrl(value)) return null;
  const path = new URL(value).pathname;
  if (/^\/admin(?:\/|$)/.test(path)) return { section: 'admin' };
  const [, language, category] = path.split('/');
  return { section: category === 'bikes' ? 'bikes' : category === 'spares' ? 'spares' : 'home', locale: language === 'sw' ? 'sw' : language === 'en' ? 'en' : undefined };
}
export function safeFilename(value: string) {
  return value.split(/[\\/]/).pop()?.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100) || 'pikipiki-export.xlsx';
}
