import type { Metadata } from "next";
import { parseFamily } from "@/components/sites/samuraiswordtokyo/families";
import { SamuraiSwordHome } from "@/components/sites/samuraiswordtokyo/SamuraiSwordHome";

export const metadata: Metadata = {
  title: "PokeShop - 일본 포켓몬·원피스 카드/TCG 스토어",
  description: "정품 일본·한국판 포켓몬 카드와 원피스 TCG 부스터 박스를 빠르게 주문할 수 있는 PokeShop 스토어입니다.",
};

/** Clone of https://samuraiswordtokyo.com/ko/?qo_tab=pokemon|onepiece */
export default async function KoreanHomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <SamuraiSwordHome family={parseFamily((await searchParams).qo_tab)} />;
}
