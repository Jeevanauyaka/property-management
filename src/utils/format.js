export function formatPrice(price, listingType) {
  const n = Number(price) || 0;
  if (listingType === "Rent") return `₹${n.toLocaleString("en-IN")}/month`;
  if (n >= 10000000) return `₹${Number((n / 10000000).toFixed(2))} Cr`;
  if (n >= 100000) return `₹${Number((n / 100000).toFixed(2))} Lakh`;
  return `₹${n.toLocaleString("en-IN")}`;
}

const placeholder =
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#e2e8f0"/><text x="400" y="310" font-family="Arial" font-size="42" text-anchor="middle" fill="#64748b">Property photo</text></svg>';

export const FALLBACK_IMG = `data:image/svg+xml,${encodeURIComponent(placeholder)}`;

export function onImgError(e) {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMG;
}
