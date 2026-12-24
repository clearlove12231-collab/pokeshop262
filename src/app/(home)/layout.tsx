import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "PokeShop - 일본 포켓몬·원피스 카드 TCG 스토어",
  description: "정품 일본·한국판 포켓몬 및 원피스 TCG 부스터 박스를 빠르게 주문할 수 있는 PokeShop 공식 스토어입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Fonts are self-hosted @font-face rules in the site stylesheet, under the
    // same family names the source CSS uses (Figtree, SST Tab *).
    <html lang="ko" dir="ltr" className="sst-hb-usdeal sst-hb-rows" data-sst-qo-b2b-js="1">
      <body className="home page-template-default page theme-samurai-sword sst-lang-ko woocommerce-js">{children}</body>
    </html>
  );
}
