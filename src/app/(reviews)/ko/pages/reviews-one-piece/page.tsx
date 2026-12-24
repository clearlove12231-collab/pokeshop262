import type { Metadata } from "next";
import { parseQuery } from "@/components/sites/samuraiswordtokyo/reviews/query";
import { ReviewsPage } from "@/components/sites/samuraiswordtokyo/reviews/ReviewsPage";

export const metadata: Metadata = {
  title: "원피스 카드 리뷰 - PokeShop",
  description: "PokeShop에서 원피스 카드 상품을 구매한 고객이 작성한 실제 구매 인증 리뷰입니다.",
};

/** Clone of https://samuraiswordtokyo.com/ko/pages/reviews-one-piece (?rv_photos, rv_stars, rv_sort, rv_page). */
export default async function OnePieceReviewsRoute({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <ReviewsPage category="one-piece" query={parseQuery(await searchParams)} />;
}
