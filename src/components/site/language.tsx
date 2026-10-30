"use client";

import { createContext, useContext } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { translate, type Locale, localizedPath } from "@/lib/i18n";

const Language = createContext<Locale>("en");
export function LanguageProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Language.Provider value={locale}>{children}</Language.Provider>;
}
export function useLanguage() {
  const locale = useContext(Language);
  return { locale, t: (text: string) => translate(locale, text) };
}
export function T({ children }: { children: string }) {
  const { t } = useLanguage();
  return <>{t(children)}</>;
}
export function LocalLink({ href, ...props }: React.ComponentProps<typeof NextLink>) {
  const { locale } = useLanguage();
  return <NextLink {...props} href={typeof href === "string" ? localizedPath(locale, href) : href} />;
}
export function LanguageToggle() {
  const pathname = usePathname();
  const { locale } = useLanguage();
  const target = locale === "en" ? "sw" : "en";
  const path = pathname.replace(/^\/(en|sw)(?=\/|$)/, "") || "/";
  return <a href={localizedPath(target, path)} hrefLang={target} lang={target}
    aria-label={target === "sw" ? "Badilisha lugha iwe Kiswahili" : "Switch language to English"}
    onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.cookie = `language=${target};path=/;max-age=31536000;SameSite=Lax`;
      window.location.assign(localizedPath(target, path) + window.location.search + window.location.hash);
    }}
    className="shrink-0 rounded-full border border-white/40 px-3 py-2 text-xs font-bold text-white hover:bg-white/10">
    {locale === "en" ? "Kiswahili" : "English"}<span aria-hidden="true" className="ml-1.5">⇄</span>
  </a>;
}
