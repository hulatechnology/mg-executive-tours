export function formatRand(zar: number): string {
  return `R${zar.toLocaleString("en-US")}`;
}

// Rand per US dollar, used to show a guide price in dollars. Fixed, not live:
// about R17.42 to R17.47 in early December 2026. Update here when the rate moves.
export const ZAR_PER_USD = 17.5;

// Rounded to the nearest $5 so it reads as a guide, not an exact quote.
export function formatUsd(zar: number): string {
  const usd = Math.round(zar / ZAR_PER_USD / 5) * 5;
  return `US$${usd.toLocaleString("en-US")}`;
}
