/**
 * Christmas 2026 site-wide 10% sale configuration.
 * Active for 1 week: 2026-12-24 00:00:00 KST through 2026-12-31 23:59:59 KST.
 */
export const CHRISTMAS_DISCOUNT = 0.1;
export const CHRISTMAS_DISCOUNT_PERCENT = 10;

export const CHRISTMAS_START_ISO = "2026-12-24T00:00:00+09:00";
export const CHRISTMAS_END_ISO = "2026-12-31T23:59:59+09:00";

export const CHRISTMAS_START_MS = Date.parse(CHRISTMAS_START_ISO);
export const CHRISTMAS_END_MS = Date.parse(CHRISTMAS_END_ISO);

export const CHRISTMAS_PERIOD_LABEL = "2026.12.24 – 12.31";

export function isChristmasSaleActive(now: Date | number = Date.now()): boolean {
  const ms = typeof now === "number" ? now : now.getTime();
  return ms >= CHRISTMAS_START_MS && ms <= CHRISTMAS_END_MS;
}

/**
 * Applies the 10% Christmas discount to a KRW amount and truncates below ₩1,000
 * (e.g. ₩135,000 × 0.9 = ₩121,500 → ₩121,000, ₩65,000 → ₩58,000, ₩90,000 → ₩81,000).
 */
export function applyChristmasDiscountWon(won: number): number {
  if (won <= 0) return 0;
  const discounted = Math.round(won * (1 - CHRISTMAS_DISCOUNT));
  return Math.max(1000, Math.floor(discounted / 1000) * 1000);
}
