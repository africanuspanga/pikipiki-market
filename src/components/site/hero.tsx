import Image from "next/image";
import { LocalLink as Link, T } from "./language";
import { whatsappLink } from "@/lib/format";
import { ArrowRight, WhatsAppGlyph } from "@/components/icons";

export function Hero({ images, available, sold }: { images: string[]; available: number; sold: number }) {
  return (
    <section className="theme-dark relative isolate overflow-hidden bg-royal pt-24 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#153fb5] via-[#12379b] to-[#071b50]" />
      {images[0] && <Image src={images[0]} alt="" fill priority sizes="100vw" className="pointer-events-none -z-10 object-cover opacity-[0.08]" />}
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 lg:pt-14">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-white/80"><span className="h-2 w-2 bg-ignite" /><T>Your motorcycle marketplace</T></p>
        <div className="mt-6 grid items-end gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <h1 className="max-w-4xl font-display text-[clamp(3.4rem,7.5vw,7.5rem)] font-black uppercase leading-[0.95] tracking-tight">
              <T>All types of motorcycles.</T><span className="mt-2 block text-white/70"><T>New &amp; used.</T></span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"><T>We sell all types of motorcycles, new and used. We also deliver to every region and outside Tanzania.</T></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/bikes" className="inline-flex items-center justify-center gap-3 rounded-full bg-ignite px-7 py-4 text-sm font-extrabold text-white hover:bg-ignite-2"><T>Explore motorcycles</T><ArrowRight className="h-5 w-5" /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-bold hover:bg-white/10"><WhatsAppGlyph className="h-5 w-5" /><T>Talk to our team</T></a>
            </div>
          </div>
          <aside className="border-l-4 border-ignite bg-white/[0.06] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-white/70"><T>Visit our showroom</T></p>
            <p className="mt-4 font-display text-4xl font-bold uppercase leading-none"> <T>{"Temeke."}</T> <br /> <T>{"Kwa Azz Ally."}</T> </p>
            <p className="mt-3 text-sm text-white/75"> <T>{"Dar es Salaam, Tanzania"}</T> </p>
            <div className="mt-7 border-t border-white/20 pt-5"><p className="font-bold"><T>Across Tanzania &amp; beyond</T></p><p className="mt-1 text-sm text-white/70"><T>Delivery arranged with you</T></p></div>
          </aside>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/20 pt-7 sm:mt-16">
          <Link href="/bikes?status=available" className="group flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
            <span className="font-display text-5xl font-bold sm:text-6xl">{available}</span><span><span className="block text-sm font-semibold"><T>Available motorcycles</T></span><span className="mt-1 flex items-center gap-2 text-xs text-white/65 group-hover:text-white"><T>View available</T><ArrowRight className="h-3 w-3" /></span></span>
          </Link>
          <Link href="/bikes?status=sold_out" className="group flex flex-col gap-1 border-l border-white/20 pl-5 sm:flex-row sm:items-center sm:gap-5 sm:pl-10">
            <span className="font-display text-5xl font-bold sm:text-6xl">{sold}</span><span><span className="block text-sm font-semibold"><T>Motorcycles sold</T></span><span className="mt-1 flex items-center gap-2 text-xs text-white/65 group-hover:text-white"><T>View sold bikes</T><ArrowRight className="h-3 w-3" /></span></span>
          </Link>
        </div>
      </div>
      <div className="h-1.5 bg-white"><div className="h-full w-1/3 bg-ignite" /></div>
    </section>
  );
}
