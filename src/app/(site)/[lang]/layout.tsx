import RootDocument, { baseMetadata, baseViewport } from "@/components/root-document";
import { LanguageProvider } from "@/components/site/language";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/sections";
import { WhatsAppFloat } from "@/components/site/whatsapp-float";
import { JsonLd } from "@/components/site/json-ld";
import { PHONE_DISPLAY } from "@/lib/format";
import { SITE, SOCIALS } from "@/lib/site";

const BUSINESS = {
  "@context": "https://schema.org",
  "@type": "MotorcycleDealer",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  image: `${SITE.url}/hero-bike.webp`,
  telephone: PHONE_DISPLAY.replace(/\s/g, ""),
  priceRange: "TSh",
  currenciesAccepted: "TZS",
  address: { "@type": "PostalAddress", streetAddress: "Kwa Azz Ally, Temeke", addressLocality: "Dar es Salaam", addressCountry: "TZ" },
  areaServed: { "@type": "Country", name: "Tanzania" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
  },
  sameAs: SOCIALS.map((s) => s.href),
};

export const metadata = baseMetadata;
export const viewport = baseViewport;
export function generateStaticParams() { return [{ lang: "en" }, { lang: "sw" }]; }

export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <RootDocument lang={lang}><LanguageProvider locale={lang}>
      <JsonLd data={BUSINESS} />
      <Navbar />
      <a href="#main-content" className="skip-link">{lang === "sw" ? "Nenda kwenye maudhui" : "Skip to content"}</a>
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </LanguageProvider></RootDocument>
  );
}
