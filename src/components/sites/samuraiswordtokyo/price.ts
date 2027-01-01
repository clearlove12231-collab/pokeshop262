/**
 * Display prices. Product data keeps the source prices in JPY; everything
 * shown on screen goes through shopWon() / offerPrice():
 *
 *   source yen × JPY_TO_KRW × PRICE_FACTOR, rounded to ROUND_STEP, + PRICE_MARKUP_WON
 *
 * and a "슈링크 없음" (no-shrink) offer costs NOSHRINK_DISCOUNT less than the
 * same product's sealed offer. Products of a game tab listed in FAMILY_DISCOUNT
 * cost that much less again.
 */
import { applyChristmasDiscountWon, isChristmasSaleActive } from "./christmas";
import type { Family } from "./families";
import { applyNewYearDiscountWon, isNewYearSaleActive } from "./newyear";
import type { Offer, Product } from "./types";

/** JPY → KRW rate (open.er-api.com, updated 2026-11-04 00:02 UTC: 1 JPY = 8.488834 KRW). */
export const JPY_TO_KRW = 8.4888;

/** Shown price relative to the source price (0.58 = 58% of the source price). */
export const PRICE_FACTOR = 0.58;

/** Prices are rounded to the nearest multiple of this step (₩47,400 → ₩45,000, ₩47,600 → ₩50,000). */
export const ROUND_STEP = 5000;

/** Added to every converted price (a multiple of ROUND_STEP, so prices stay on ₩5,000 steps). */
export const PRICE_MARKUP_WON = 50000;

/** No-shrink offers cost this much less than the sealed offer of the same product. */
export const NOSHRINK_DISCOUNT = 0.15;

/**
 * Extra discount per game tab (0.15 = 15% off), taken off the shop price
 * (after the markup) and rounded to ROUND_STEP — e.g. One Piece ₩115,000 → ₩100,000.
 */
export const FAMILY_DISCOUNT: Partial<Record<Family, number>> = { onepiece: 0.15 };

/**
 * Site-wide base price discount (0.10 = 10% off), applied across all products
 * on top of the standard shop price and rounded to ROUND_STEP (₩5,000) —
 * e.g. ₩100,000 → ₩90,000, ₩70,000 → ₩65,000.
 */
export const BASE_DISCOUNT = 0.1;

export const CURRENCY_SYMBOL = "₩";

const roundWon = (won: number) => Math.round(won / ROUND_STEP) * ROUND_STEP;

/** Source yen converted and scaled by PRICE_FACTOR, rounded (at least one step for anything priced). */
export function toWon(yen: number): number {
  const won = yen * JPY_TO_KRW * PRICE_FACTOR;
  if (won <= 0) return 0;
  return Math.max(ROUND_STEP, roundWon(won));
}

/** Shop price for a source price in yen: toWon() + PRICE_MARKUP_WON (0 stays 0). */
export function shopWon(yen: number): number {
  return yen > 0 ? toWon(yen) + PRICE_MARKUP_WON : 0;
}

/**
 * The source yen that shopWon() turns into `won` (no game-tab discount). Owner-added
 * products keep a fixed priceWon; this gives them a priceYen for the price sort and filter.
 */
export function yenForWon(won: number): number {
  return Math.round(Math.max(0, won - PRICE_MARKUP_WON) / (JPY_TO_KRW * PRICE_FACTOR));
}

function applyBaseDiscount(won: number): number {
  return won && BASE_DISCOUNT ? Math.max(ROUND_STEP, roundWon(won * (1 - BASE_DISCOUNT))) : won;
}

/** Shop price on a game tab: shopWon() less FAMILY_DISCOUNT and BASE_DISCOUNT, rounded to ROUND_STEP. */
export function familyWon(yen: number, family: Family): number {
  const won = shopWon(yen);
  const discount = FAMILY_DISCOUNT[family] ?? 0;
  const afterFamily = won && discount ? Math.max(ROUND_STEP, roundWon(won * (1 - discount))) : won;
  return applyBaseDiscount(afterFamily);
}

/** Game tab of a product, from its group id (e.g. "onepiece-box"). */
const familyOf = (product: Product) => product.group.split("-")[0] as Family;

export interface OfferPrice {
  /** What the customer pays (shown, and used by the cart). */
  pay: number;
  /** Struck-through regular price when the offer is on sale and the rounded prices differ. */
  regular?: number;
}

function baseOfferPrice(product: Product, offer: Offer): OfferPrice | null {
  if (offer.priceState !== "priced") return null;
  // Owner-added products are priced in won directly (with the site-wide BASE_DISCOUNT applied).
  if (offer.priceWon) return { pay: applyBaseDiscount(offer.priceWon) };
  if (offer.type === "noshrink") {
    const sealed = product.offers.find((o) => o.type === "sealed" && o.priceState === "priced");
    const sealedPay = sealed ? baseOfferPrice(product, sealed)?.pay : undefined;
    if (sealedPay) return { pay: Math.min(roundWon(sealedPay * (1 - NOSHRINK_DISCOUNT)), sealedPay - ROUND_STEP) };
  }
  const family = familyOf(product);
  const pay = familyWon(offer.priceYen, family);
  const regular = offer.saleRegularYen ? familyWon(offer.saleRegularYen, family) : 0;
  return regular && regular !== pay ? { pay, regular } : { pay };
}

function applySeasonalPromoWon(won: number): number | null {
  if (isNewYearSaleActive()) return applyNewYearDiscountWon(won);
  if (isChristmasSaleActive()) return applyChristmasDiscountWon(won);
  return null;
}

/**
 * Price shown for an offer, or null when the source shows none ("ASK" / missing).
 * A no-shrink offer is priced from the same product's sealed offer: its paid
 * price minus NOSHRINK_DISCOUNT, rounded to ROUND_STEP, always below the sealed price.
 * During an active seasonal sale window (Christmas / New Year), applies the 10% discount.
 */
export function offerPrice(product: Product, offer: Offer): OfferPrice | null {
  const base = baseOfferPrice(product, offer);
  if (!base) return null;
  const discounted = applySeasonalPromoWon(base.pay);
  if (discounted === null) return base;
  const regular = base.regular && base.regular > discounted ? base.regular : base.pay;
  return regular !== discounted ? { pay: discounted, regular } : { pay: discounted };
}

/** Number part only, e.g. 100,000 (product cards render the symbol separately). */
export function formatAmount(won: number): string {
  return won.toLocaleString("ko-KR");
}

/** Full label for an amount already in won, e.g. ₩100,000. */
export function formatWon(won: number): string {
  return `${CURRENCY_SYMBOL}${formatAmount(won)}`;
}

/** Full label for a source price in yen at a game tab's shop prices, e.g. ¥10,000 → ₩100,000 (Pokemon). */
export function formatPrice(yen: number, family: Family): string {
  const won = familyWon(yen, family);
  const promoWon = applySeasonalPromoWon(won);
  return formatWon(promoWon !== null ? promoWon : won);
}
