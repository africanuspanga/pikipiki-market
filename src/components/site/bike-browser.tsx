"use client";
import { T, useLanguage } from "./language";
import { UrlFilterSync } from "./url-filter-sync";

import { useMemo, useState } from "react";
import { matchesPrice, isAvailable } from "@/lib/catalog";
import { soldLast } from "@/lib/format";
import { CATEGORIES, type Brand, type ProductWithRelations } from "@/lib/types";
import { ProductCard } from "./product-card";

type Filters = { brand: string; category: string; condition: string; q: string; status: string; min: string; max: string };
const EMPTY: Filters = { brand: "", category: "", condition: "", q: "", status: "", min: "", max: "" };
type Sort = "featured" | "price-asc" | "price-desc" | "newest";

export function BikeBrowser({
  products,
  brands,
  initial = EMPTY,
}: {
  products: ProductWithRelations[];
  brands: Brand[];
  initial?: Filters;
}) {
  const { t } = useLanguage();
  const [f, setF] = useState<Filters>(initial);
  // The page is static (cached); URL filters are applied in the browser.
  const syncFromUrl = (params: URLSearchParams) =>
    setF(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, params.get(k) ?? ""])) as Filters);

  const [sort, setSort] = useState<Sort>("featured");

  const set = (k: keyof Filters, v: string) => {
    const next = { ...f, [k]: v };
    setF(next);
    const params = new URLSearchParams(Object.entries(next).filter(([, val]) => val) as [string, string][]);
    window.history.replaceState(null, "", params.size ? `?${params}` : window.location.pathname);
  };

  const list = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const out = products.filter(
      (p) =>
        matchesPrice(p.price, f.min, f.max) &&
        (!f.status || (f.status === "available" ? isAvailable(p.stock_status) : p.stock_status === f.status)) &&
        (!f.brand || p.brand?.slug === f.brand) &&
        (!f.category || p.category === f.category) &&
        (!f.condition || p.condition === f.condition) &&
        (!q || `${p.name} ${p.brand?.name ?? ""} ${p.category}`.toLowerCase().includes(q)),
    );
    if (sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "newest") out.sort((a, b) => b.created_at.localeCompare(a.created_at));
    return soldLast(out);
  }, [products, f, sort]);

  const active = Object.values(f).some(Boolean);

  return (
    <>
      <UrlFilterSync onChange={syncFromUrl} />
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-royal"><span>{products.filter((p) => isAvailable(p.stock_status)).length} <T>Available motorcycles</T></span><span>{products.filter((p) => p.stock_status === "sold_out").length} <T>Motorcycles sold</T></span></div>
      <div className="top-16 z-20 -mx-4 mt-8 border-y border-line bg-ink/90 px-4 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-2xl sm:border lg:top-20">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <input
            type="search"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder={t("Search bikes…")}
            className="field col-span-2 md:col-span-1"
            aria-label={t("Search bikes")}
          />
          <select className="field" value={f.brand} onChange={(e) => set("brand", e.target.value)} aria-label={t("Brand")}>
            <option value=""> <T>{"All brands"}</T> </option>
            {brands.map((b) => (
              <option key={b.id} value={b.slug}>{b.name}</option>
            ))}
          </select>
          <select className="field" value={f.category} onChange={(e) => set("category", e.target.value)} aria-label={t("Category")}>
            <option value=""> <T>{"All types"}</T> </option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}><T>{c}</T></option>
            ))}
          </select>
          <select className="field" value={f.condition} onChange={(e) => set("condition", e.target.value)} aria-label={t("Condition")}>
            <option value=""> <T>{"New & used"}</T> </option>
            <option value="new"> <T>{"New"}</T> </option>
            <option value="used"> <T>{"Used"}</T> </option>
          </select>
          <select className="field" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t("Sort")}>
            <option value="featured"> <T>{"Featured"}</T> </option>
            <option value="price-asc"> <T>{"Price: low → high"}</T> </option>
            <option value="price-desc"> <T>{"Price: high → low"}</T> </option>
            <option value="newest"> <T>{"Newest"}</T> </option>
          </select>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <label className="text-xs font-bold"><T>Availability</T><select className="field mt-1" value={f.status} onChange={(e) => set("status", e.target.value)}>
            <option value="">{t("All availability")}</option><option value="available">{t("Available")}</option><option value="sold_out">{t("Sold")}</option><option value="pre_order">{t("Pre-order")}</option>
          </select></label>
          <label className="text-xs font-bold"><T>Min price (TSh)</T><input type="number" min="0" className="field mt-1" value={f.min} onChange={(e) => set("min", e.target.value)} /></label>
          <label className="text-xs font-bold"><T>Max price (TSh)</T><input type="number" min="0" className="field mt-1" value={f.max} onChange={(e) => set("max", e.target.value)} /></label>
        </div>
        {f.min && f.max && Number(f.min) > Number(f.max) && <p role="status" className="mt-2 text-sm text-ignite"><T>Minimum price must not exceed maximum price.</T></p>}
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-mute">
        <p aria-live="polite">
          {list.length} {t(list.length === 1 ? "bike" : "bikes")}
        </p>
        {active && (
          <button
            onClick={() => {
              setF({ brand: "", category: "", condition: "", q: "", min: "", max: "", status: "" });
              window.history.replaceState(null, "", window.location.pathname);
            }}
            className="font-semibold text-ignite hover:underline"
          > <T>{"Clear filters"}</T> </button>
        )}
      </div>

      {list.length ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-3xl border border-dashed border-line p-12 text-center text-mute"> <T>{"No bikes match those filters yet — message us on WhatsApp and we'll find one for you."}</T> </p>
      )}
    </>
  );
}
