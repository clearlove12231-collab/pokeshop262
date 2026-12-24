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
 * Applies the 10% Christmas discount cleanly to a KRW amount.
 * Base shop prices are multiples of ₩5,000, so ×0.9 yields clean ₩500 steps
 * (e.g. ₩70,000 → ₩63,000, ₩95,000 → ₩85,500, ₩100,000 → ₩90,000).
 */
export function applyChristmasDiscountWon(won: number): number {
  if (won <= 0) return 0;
  return Math.max(100, Math.round((won * (1 - CHRISTMAS_DISCOUNT)) / 100) * 100);
}
