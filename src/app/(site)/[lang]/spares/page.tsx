import { pageMetadata } from "@/lib/seo";
import { T } from "@/components/site/language";
import type { Metadata } from "next";
import { getSpares } from "@/lib/data";
import { whatsappLink } from "@/lib/format";
import { SpareBrowser } from "@/components/site/spare-browser";
import { SpareOrderForm } from "@/components/site/spare-order-form";
import { WhatsAppGlyph } from "@/components/icons";

export const revalidate = 60;
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return pageMetadata(lang, "/spares", lang === "sw" ? "Vipuri na vifaa vya pikipiki" : "Motorcycle spares & accessories", lang === "sw" ? "Nunua vipuri, matairi, breki, kofia ngumu na vifaa vya pikipiki Temeke, Dar es Salaam. Tazama picha na chagua kwa bei." : "Shop motorcycle spares, tyres, brakes, helmets and accessories in Temeke, Dar es Salaam. View photos and filter by price.");
}

export default async function SparesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const [spares, query] = await Promise.all([getSpares(), searchParams]);
  const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-ignite">
        <span className="h-px w-8 bg-ignite" /> <T>{"Genuine parts"}</T> </p>
      <h1 className="mt-3 font-display text-6xl font-black uppercase leading-[0.9] sm:text-8xl"> <T>{"Spares & accessories"}</T> </h1>
      <p className="mt-4 max-w-xl text-bone/70"> <T>{"Can't see the part you need? Send us the bike model on WhatsApp and we'll check stock for you."}</T> </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="#order"
          className="inline-flex items-center gap-2 rounded-full bg-ignite px-6 py-3 font-extrabold uppercase text-white transition hover:bg-ignite-2"
        > <T>{"Order a part"}</T> </a>
        <a
          href={whatsappLink("Habari! I'm looking for a spare part.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-extrabold text-night transition hover:brightness-110"
        >
          <WhatsAppGlyph className="h-5 w-5" /> <T>{"Ask for a part"}</T> </a>
      </div>
      <div className="mt-10">
        <SpareBrowser spares={spares} initial={{ q: one(query.q), min: one(query.min), max: one(query.max), status: one(query.status) }} />
      </div>
      <div className="mx-auto mt-16 max-w-2xl">
        <SpareOrderForm spares={spares} />
      </div>
    </div>
  );
}
