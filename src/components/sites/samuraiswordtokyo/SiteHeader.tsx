"use client";

/* eslint-disable @next/next/no-img-element */
import { CHRISTMAS_DISCOUNT_PERCENT, isChristmasSaleActive } from "./christmas";
import { useStore } from "./store";

/**
 * Store header with PokeShop brand lockup, quick nav, and cart drawer trigger.
 */
export function SiteHeader() {
  const { cartCount, setCartOpen } = useStore();
  const xmas = isChristmasSaleActive();

  return (
    <header className={`sst-header ps-header${xmas ? " ps-header--xmas" : ""}`}>
      <div className="sst-container sst-header__main ps-header__main">
        <a className="sst-brand ps-brand" href="/ko?qo_tab=pokemon">
          <span className="ps-brand__avatar">
            <img src="/images/pokeshop-logo.webp" alt="PokeShop" width={256} height={256} />
            {xmas && (
              <svg className="ps-santa-hat" viewBox="0 0 36 28" aria-hidden="true" focusable="false">
                <path d="M5 20 C8 6, 22 2, 31 9 C26 11, 25 16, 26 20 Z" fill="#dc2626" />
                <rect x="3" y="18" width="24" height="5.5" rx="2.75" fill="#ffffff" stroke="#e5e7eb" strokeWidth="0.8" />
                <circle cx="31.5" cy="9.5" r="3.4" fill="#ffffff" stroke="#e5e7eb" strokeWidth="0.8" />
              </svg>
            )}
          </span>
          <span className="ps-brand__text">
            <strong>
              PokeShop
              {xmas && <span className="ps-brand__xmas-pill">🎄 {CHRISTMAS_DISCOUNT_PERCENT}% SALE</span>}
            </strong>
            <small>JAPAN TCG STORE</small>
          </span>
        </a>
        <nav className="ps-nav" aria-label="주요 메뉴">
          <a href="/ko?qo_tab=pokemon">포켓몬</a>
          <a href="/ko?qo_tab=onepiece">원피스</a>
          <a href="/ko/pages/reviews-pokemon">고객 리뷰</a>
        </nav>
        <div className="sst-actions">
          {/* An <a> like the source, so the icon-link styles apply unchanged; it opens the drawer. */}
          <a
            className="sst-icon-link sst-cart-toggle"
            href="#sst-cart-drawer"
            role="button"
            aria-label="장바구니"
            onClick={(e) => {
              e.preventDefault();
              setCartOpen(true);
            }}
          >
            <svg focusable="false" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 7h12l-1 14H7L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            <span>장바구니</span>
            <span className="sst-cart-count">{cartCount > 0 ? cartCount : ""}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
