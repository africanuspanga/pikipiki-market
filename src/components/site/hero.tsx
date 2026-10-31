import Image from "next/image";
import { LocalLink as Link, T } from "./language";
import { whatsappLink } from "@/lib/format";
import { ArrowRight, WhatsAppGlyph } from "@/components/icons";

export function Hero({ images, available, sold }: { images: string[]; available: number; sold: number }) {
  return (
    <section className="theme-dark relative isolate overflow-hidden bg-[#171b22] pt-24 text-center sm:pt-32">
      <Image src={images[0] || "/hero-dar-es-salaam.webp"} alt="" fill preload sizes="100vw" className="pointer-events-none -z-20 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-black/55 to-[#111820]/90" />
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-14 lg:pt-20">
        <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/85"><span className="h-2 w-2 bg-ignite" /><T>Your motorcycle marketplace</T></p>
        <h1 className="mx-auto mt-6 max-w-5xl font-display text-[clamp(3.2rem,7.5vw,7rem)] font-black uppercase leading-[0.98] tracking-tight text-white">
          <T>All types of motorcycles.</T><span className="mt-2 block text-white/85"><T>New &amp; used.</T></span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg"><T>We sell all types of motorcycles, new and used. We also deliver to every region and outside Tanzania.</T></p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/bikes" className="inline-flex items-center justify-center gap-3 rounded-full bg-ignite px-7 py-4 text-sm font-extrabold text-white hover:bg-ignite-2"><T>Explore motorcycles</T><ArrowRight className="h-5 w-5" /></Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-black/20 px-7 py-4 text-sm font-bold text-white hover:bg-white/10"><WhatsAppGlyph className="h-5 w-5" /><T>Talk to our team</T></a>
        </div>
        <aside className="mx-auto mt-12 max-w-3xl border-y border-white/20 py-6">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70"><T>Visit our showroom</T></p>
          <p className="mt-3 font-display text-3xl font-bold uppercase text-white"><T>Temeke.</T> <T>Kwa Azz Ally.</T></p>
          <p className="mt-2 text-sm text-white/80"><T>Dar es Salaam, Tanzania</T></p>
          <p className="mt-3 text-sm text-white/80"><T>Across Tanzania &amp; beyond</T> · <T>Delivery arranged with you</T></p>
        </aside>
        <div className="mx-auto mt-7 grid max-w-3xl grid-cols-2 gap-4">
          <Link href="/bikes?status=available" className="group flex flex-col items-center gap-2">
            <span className="font-display text-5xl font-bold text-white sm:text-6xl">{available}</span><span className="text-sm font-semibold text-white"><T>Available motorcycles</T></span><span className="flex items-center justify-center gap-2 text-xs text-white/75 group-hover:text-white"><T>View available</T><ArrowRight className="h-3 w-3" /></span>
          </Link>
          <Link href="/bikes?status=sold_out" className="group flex flex-col items-center gap-2 border-l border-white/20">
            <span className="font-display text-5xl font-bold text-white sm:text-6xl">{sold}</span><span className="text-sm font-semibold text-white"><T>Motorcycles sold</T></span><span className="flex items-center justify-center gap-2 text-xs text-white/75 group-hover:text-white"><T>View sold bikes</T><ArrowRight className="h-3 w-3" /></span>
          </Link>
        </div>
      </div>
      <div className="h-1.5 bg-white"><div className="mx-auto h-full w-1/3 bg-ignite" /></div>
    </section>
  );
}
