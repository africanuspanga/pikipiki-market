import { pageMetadata } from "@/lib/seo";
import { T } from "@/components/site/language";
import { LocalLink as Link } from "@/components/site/language";
import { getBrands, getHeroImages, getProducts, getSpares, getTestimonials } from "@/lib/data";
import { AppDownload } from "@/components/site/app-download";
import { Hero } from "@/components/site/hero";
import { BrandGrid, BrandMarquee, SectionHeading } from "@/components/site/brands";
import { ProductCard } from "@/components/site/product-card";
import { Categories, CtaBanner, HowItWorks, WhyUs } from "@/components/site/sections";
import { SparesSection } from "@/components/site/spares";
import { Testimonials } from "@/components/site/testimonials";
import { ArrowRight } from "@/components/icons";

// Fallback only: admin saves call revalidateSite() for instant updates.
export const revalidate = 600;
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return pageMetadata(lang, "", lang === "sw" ? "PikiPiki Market — Pikipiki mpya na zilizotumika Tanzania" : "PikiPiki Market — New & used motorcycles for sale in Tanzania", lang === "sw" ? "Tunauza pikipiki aina zote, mpya na zilizotumika, vipuri na vifaa. Temeke, Kwa Azz Ally, Dar es Salaam. Tunasafirisha mikoa yote na nje ya Tanzania." : "Buy new and used motorcycles, spares and accessories at PikiPiki Market in Temeke, Kwa Azz Ally, Dar es Salaam. Delivery across Tanzania and beyond.");
}

export default async function HomePage() {
  const [brands, products, spares, testimonials, heroImages] = await Promise.all([
    getBrands(),
    getProducts(),
    getSpares(),
    getTestimonials(),
    getHeroImages(),
  ]);

  const available = products.filter((p) => ["in_stock", "low_stock"].includes(p.stock_status));
  const featured = available.filter((p) => p.is_featured);
  const showcase = (featured.length >= 3 ? featured : available).slice(0, 6);
  // "Other" is a catch-all for filters and the admin, not a brand to show off.
  const showcaseBrands = brands.filter((b) => b.slug !== "other");
  const counts = products.reduce<Record<string, number>>((acc, p) => {
    if (p.brand_id) acc[p.brand_id] = (acc[p.brand_id] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <Hero images={heroImages} available={available.length} sold={products.filter((p) => p.stock_status === "sold_out").length} />
      <BrandMarquee brands={showcaseBrands} />

      <section id="bikes" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-8 pt-20 sm:px-6 lg:pt-28">
        <SectionHeading
          eyebrow="Hot in the showroom"
          title="Featured bikes"
          action={
            <Link href="/bikes" className="group inline-flex items-center gap-2 font-bold text-ignite"> <T>{"View all"}</T> {products.length} <T>{"bikes"}</T> <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          }
        />
      </section>
      <Categories />
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        {showcase.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {showcase.map((p, i) => (
              <ProductCard key={p.id} product={p} priority={i < 2} />
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-line p-12 text-center text-mute"> <T>{"New bikes are arriving soon. Message us on WhatsApp for today's stock."}</T> </p>
        )}
      </section>

      <SparesSection spares={spares} />
      <BrandGrid brands={showcaseBrands} counts={counts} />
      <WhyUs />
      <Testimonials items={testimonials} />
      <HowItWorks />
      <AppDownload />
      <CtaBanner />
    </>
  );
}
