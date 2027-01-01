/**
 * New Year 2027 site-wide 10% sale configuration.
 * Active for 1 week: 2027-01-01 00:00:00 KST through 2027-01-08 23:59:59 KST.
 */
export const NEWYEAR_DISCOUNT = 0.1;
export const NEWYEAR_DISCOUNT_PERCENT = 10;

export const NEWYEAR_START_ISO = "2027-01-01T00:00:00+09:00";
export const NEWYEAR_END_ISO = "2027-01-08T23:59:59+09:00";

export const NEWYEAR_START_MS = Date.parse(NEWYEAR_START_ISO);
export const NEWYEAR_END_MS = Date.parse(NEWYEAR_END_ISO);

export const NEWYEAR_PERIOD_LABEL = "2027.01.01 – 01.08";

export function isNewYearSaleActive(now: Date | number = Date.now()): boolean {
  const ms = typeof now === "number" ? now : now.getTime();
  return ms >= NEWYEAR_START_MS && ms <= NEWYEAR_END_MS;
}

/**
 * Applies the 10% New Year discount to a KRW amount and truncates below ₩1,000
 * (e.g. ₩135,000 × 0.9 = ₩121,500 → ₩121,000, ₩65,000 → ₩58,000, ₩90,000 → ₩81,000).
 */
export function applyNewYearDiscountWon(won: number): number {
  if (won <= 0) return 0;
  const discounted = Math.round(won * (1 - NEWYEAR_DISCOUNT));
  return Math.max(1000, Math.floor(discounted / 1000) * 1000);
}
