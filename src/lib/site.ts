export const SITE = {
  name: "PikiPiki Market",
  tagline: "Pikipiki bora, bei poa.",
  description:
    "New and used motorcycles, spare parts and accessories in Temeke, Dar es Salaam. We deliver to all regions of Tanzania and beyond Tanzania.",
  location: "Dar es Salaam, Temeke, Kwa Azz Ally",
  /** Studio cut-out used in the hero. */
  heroImage: "/hero-bike.webp",
  whatsappIcon: "/whatsapp.png",
  url: "https://www.pikipikimarket.com",
};

export const SOCIALS = [
  { name: "TikTok", href: "https://www.tiktok.com/@pikipiki_market" },
  { name: "Instagram", href: "https://www.instagram.com/pikipiki_market/" },
  { name: "Facebook", href: "https://www.facebook.com/share/1DiumfDV8M/" },
  { name: "YouTube", href: "https://www.youtube.com/@pikipiki_market" },
] as const;

/** Logos in /public/brands, keyed by brand slug. Brands added later in the admin fall back to a text wordmark. */
export const BRAND_LOGOS: Record<string, string> = {
  sinoray: "/brands/sinoray.webp",
  honda: "/brands/honda.webp",
  boxer: "/brands/boxer.webp",
  tvs: "/brands/tvs.webp",
  ktm: "/brands/ktm.webp",
  yamaha: "/brands/yamaha.webp",
  ducati: "/brands/ducati.webp",
  haojue: "/brands/haojue.webp",
};
