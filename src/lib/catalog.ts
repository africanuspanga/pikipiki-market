export const isAvailable = (status: string) => status === "in_stock" || status === "low_stock";
export function matchesPrice(price: number, min: string, max: string) {
  if (!min && !max) return true;
  // A zero price means "call for price", not a free product.
  if (price <= 0) return false;
  return (!min || price >= Number(min)) && (!max || price <= Number(max));
}
