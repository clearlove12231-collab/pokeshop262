import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "고객 리뷰 - PokeShop",
  description: "PokeShop에서 포켓몬·원피스 TCG 상품을 구매한 고객들의 실제 인증 리뷰입니다.",
};

/**
 * Root layout for the reviews page. The source reviews page has its own body
 * classes (sst-rvp-page …), which its stylesheet keys on, so it gets a separate
 * root layout from the home page (switching between them is a full page load).
 */
export default function ReviewsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" dir="ltr">
      <body className="wp-singular page-template-default page wp-theme-samurai-sword theme-samurai-sword sst-rvp-page sst-lang-ko woocommerce-js">
        {children}
      </body>
    </html>
  );
}
