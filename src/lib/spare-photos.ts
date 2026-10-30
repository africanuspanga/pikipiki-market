import type { Spare, SparePhoto } from "./types";

/** Legacy single-photo listings remain readable before and after migration. */
export function sparePhotos(spare: Pick<Spare, "photos" | "image_url" | "storage_path">): SparePhoto[] {
  if (spare.photos?.length) return spare.photos;
  return spare.image_url ? [{ url: spare.image_url, storage_path: spare.storage_path }] : [];
}
