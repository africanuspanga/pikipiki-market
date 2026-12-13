import { pageMetadata } from "@/lib/seo";
import { T } from "@/components/site/language";
import type { Metadata } from "next";
import { getBrands, getProducts } from "@/lib/data";
import { BikeBrowser } from "@/components/site/bike-browser";

// Fallback only: admin saves call revalidateSite() for instant updates.
export const revalidate = 600;
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(lang, "/bikes", lang === "sw" ? "Nunua pikipiki mpya na zilizotumika" : "Shop new & used motorcycles", lang === "sw" ? "Chagua pikipiki kwa chapa, bei na upatikanaji. Tembelea PikiPiki Market, Temeke, Dar es Salaam. Tunasafirisha mikoa yote na nje ya Tanzania." : "Browse motorcycles by brand, price and availability. Visit PikiPiki Market in Temeke, Dar es Salaam. Delivery across Tanzania and beyond.");
}

// No searchParams here: reading them made this page render on every request.
// BikeBrowser applies URL filters in the browser, so the page stays cached.
export default async function BikesPage() {
  const [brands, products] = await Promise.all([getBrands(), getProducts()]);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-ignite">
        <span className="h-px w-8 bg-ignite" /> <T>{"Showroom"}</T> </p>
      <h1 className="mt-3 font-display text-6xl font-black uppercase leading-[0.9] sm:text-8xl"> <T>{"All bikes"}</T> </h1>
      <BikeBrowser
        products={products}
        brands={brands}
      />
    </div>
  );
}
