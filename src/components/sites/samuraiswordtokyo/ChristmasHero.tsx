"use client";

import { CHRISTMAS_DISCOUNT_PERCENT, CHRISTMAS_PERIOD_LABEL, isChristmasSaleActive } from "./christmas";
import { useChristmasCountdown } from "./ChristmasAtmosphere";

export function ChristmasHero() {
  const remaining = useChristmasCountdown();
  if (!isChristmasSaleActive()) return null;

  return (
    <section className="ps-xmas-hero" aria-label="크리스마스 특별 세일 배너">
      <div className="ps-xmas-hero__bg-glow" aria-hidden="true" />
      <div className="ps-xmas-hero__content">
        <div className="ps-xmas-hero__eyebrow-row">
          <span className="ps-xmas-hero__eyebrow">✦ 2026 CHRISTMAS SPECIAL SALE</span>
          <span className="ps-xmas-hero__period">{CHRISTMAS_PERIOD_LABEL} (1주일간)</span>
        </div>
        <h1 className="ps-xmas-hero__title">
          크리스마스 <span className="ps-xmas-hero__accent">전품목 {CHRISTMAS_DISCOUNT_PERCENT}% OFF</span>
        </h1>
        <p className="ps-xmas-hero__desc">
          포켓몬 · 원피스 카드 모든 상품에 크리스마스 특별 10% 할인이 자동 적용되어 표시됩니다.{" "}
          <br className="ps-xmas-hero__br" />
          장바구니에 담으면 할인가 그대로 즉시 반영됩니다!
        </p>
        <div className="ps-xmas-hero__meta">
          <span className="ps-xmas-hero__chip">🎁 전 상품 자동 할인 적용</span>
          {remaining && <span className="ps-xmas-hero__countdown">⏰ 마감까지 {remaining}</span>}
        </div>
      </div>

      <div className="ps-xmas-hero__art" aria-hidden="true">
        <svg viewBox="0 0 180 150" className="ps-xmas-hero__svg" focusable="false">
          {/* Soft winter sparkles */}
          <circle cx="24" cy="28" r="2.5" fill="#fde68a" opacity="0.85" />
          <circle cx="152" cy="24" r="3" fill="#fef3c7" opacity="0.9" />
          <circle cx="164" cy="72" r="2" fill="#fde68a" opacity="0.7" />
          <circle cx="18" cy="96" r="2" fill="#ffffff" opacity="0.6" />
          {/* Stylized Christmas Tree */}
          <rect x="78" y="114" width="16" height="22" rx="3" fill="#78350f" />
          <polygon points="86,18 46,66 126,66" fill="#15803d" />
          <polygon points="86,42 36,92 136,92" fill="#166534" />
          <polygon points="86,66 28,118 144,118" fill="#14532d" />
          {/* Tree Star */}
          <polygon
            points="86,4 90,14 101,14 92,20 95,30 86,24 77,30 80,20 71,14 82,14"
            fill="#fbbf24"
          />
          {/* Ornaments */}
          <circle cx="74" cy="54" r="4.5" fill="#ef4444" />
          <circle cx="99" cy="60" r="4" fill="#fbbf24" />
          <circle cx="64" cy="82" r="4.5" fill="#fbbf24" />
          <circle cx="88" cy="78" r="4.5" fill="#f87171" />
          <circle cx="108" cy="86" r="4.5" fill="#ef4444" />
          <circle cx="56" cy="106" r="4.5" fill="#f87171" />
          <circle cx="82" cy="104" r="5" fill="#fbbf24" />
          <circle cx="114" cy="108" r="4.5" fill="#fde68a" />
          {/* Gift box */}
          <rect x="116" y="106" width="38" height="30" rx="4" fill="#dc2626" />
          <rect x="132" y="106" width="6" height="30" fill="#fbbf24" />
          <rect x="116" y="118" width="38" height="6" fill="#fbbf24" />
          <ellipse cx="130" cy="104" rx="6" ry="3.5" fill="#fbbf24" />
          <ellipse cx="140" cy="104" rx="6" ry="3.5" fill="#fbbf24" />
        </svg>
        <div className="ps-xmas-hero__badge-big">
          <strong>10%</strong>
          <span>OFF</span>
        </div>
      </div>
    </section>
  );
}
