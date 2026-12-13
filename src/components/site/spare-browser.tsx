"use client";
import { useState } from "react";
import { matchesPrice } from "@/lib/catalog";
import type { Spare } from "@/lib/types";
import { SparesGrid } from "./spares";
import { T, useLanguage } from "./language";
import { UrlFilterSync } from "./url-filter-sync";

type Filters = { q: string; min: string; max: string; status: string };
const EMPTY: Filters = { q: "", min: "", max: "", status: "" };
export function SpareBrowser({ spares, initial = EMPTY }: { spares: Spare[]; initial?: Filters }) {
  const { t } = useLanguage();
  const [filters, setFilters] = useState(initial);
  // The page is static (cached); URL filters are applied in the browser.
  const syncFromUrl = (params: URLSearchParams) =>
    setFilters(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, params.get(k) ?? ""])) as Filters);
  const { q, min, max, status } = filters;
  const set = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams(Object.entries(next).filter(([, value]) => value));
    window.history.replaceState(null, "", window.location.pathname + (params.size ? `?${params}` : "") + window.location.hash);
  };
  const list = spares.filter((s) => matchesPrice(s.price, min, max) && (!status || s.stock_status === status) && `${s.name} ${s.fits ?? ""} ${t(s.category)}`.toLowerCase().includes(q.trim().toLowerCase()));
  return <>
    <UrlFilterSync onChange={syncFromUrl} />
    <div className="mb-6 rounded-2xl border border-line bg-white p-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <label className="col-span-2 text-xs font-bold lg:col-span-1"><T>Spares</T><input className="field mt-1" type="search" placeholder={t("Search spares…")} value={q} onChange={(e) => set({ q: e.target.value })} /></label>
        <label className="text-xs font-bold"><T>Availability</T><select className="field mt-1" value={status} onChange={(e) => set({ status: e.target.value })}><option value="">{t("All availability")}</option><option value="in_stock">{t("Available")}</option><option value="sold_out">{t("Sold")}</option></select></label>
        <label className="text-xs font-bold"><T>Min price (TSh)</T><input className="field mt-1" type="number" min="0" value={min} onChange={(e) => set({ min: e.target.value })} /></label>
        <label className="text-xs font-bold"><T>Max price (TSh)</T><input className="field mt-1" type="number" min="0" value={max} onChange={(e) => set({ max: e.target.value })} /></label>
      </div>
      {min && max && Number(min) > Number(max) && <p role="status" className="mt-3 text-sm text-ignite"><T>Minimum price must not exceed maximum price.</T></p>}
      <div className="mt-4 flex justify-between text-sm"><p aria-live="polite"><T>Results</T>: {list.length}</p>{(q || min || max || status) && <button className="font-bold text-royal" onClick={() => { set({ q: "", min: "", max: "", status: "" }); }}><T>Clear filters</T></button>}</div>
    </div>
    {list.length ? <SparesGrid spares={list} /> : <p className="rounded-2xl border border-dashed border-line p-10 text-center text-mute"><T>No spares match your filters.</T></p>}
  </>;
}
