import type { Metadata } from "next";
import { SITE } from "./site";
import { isLocale, type Locale } from "./i18n";

export function languageAlternates(path: string) {
  return { en: `${SITE.url}/en${path}`, sw: `${SITE.url}/sw${path}`, "x-default": `${SITE.url}/en${path}` };
}
export function pageMetadata(lang: string, path: string, title: string, description: string): Metadata {
  const locale: Locale = isLocale(lang) ? lang : "en";
  const url = `${SITE.url}/${locale}${path}`;
  return {
    title, description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { title, description, url, siteName: SITE.name, locale: locale === "sw" ? "sw_TZ" : "en_TZ", alternateLocale: locale === "sw" ? "en_TZ" : "sw_TZ", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
