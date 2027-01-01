"use client";

import { NEWYEAR_DISCOUNT_PERCENT, NEWYEAR_PERIOD_LABEL, isNewYearSaleActive } from "./newyear";
import { useNewYearCountdown } from "./NewYearAtmosphere";

export function NewYearHero() {
  const remaining = useNewYearCountdown();
  if (!isNewYearSaleActive()) return null;

  return (
    <section className="ps-ny-hero" aria-label="2027 새해 특별 세일 배너">
      <div className="ps-ny-hero__bg-glow" aria-hidden="true" />
      <div className="ps-ny-hero__content">
        <div className="ps-ny-hero__eyebrow-row">
          <span className="ps-ny-hero__eyebrow">✦ 2027 HAPPY NEW YEAR SALE</span>
          <span className="ps-ny-hero__period">{NEWYEAR_PERIOD_LABEL} (1주일간)</span>
        </div>
        <h1 className="ps-ny-hero__title">
          2027 새해 기념 <span className="ps-ny-hero__accent">전품목 {NEWYEAR_DISCOUNT_PERCENT}% OFF</span>
        </h1>
        <p className="ps-ny-hero__desc">
          새해 복 많이 받으세요! 포켓몬 · 원피스 카드 모든 상품에 새해 10% 할인이 자동 적용되어 표시됩니다.{" "}
          <br className="ps-ny-hero__br" />
          1,000원 미만 단위는 깔끔하게 절사되어 장바구니에 즉시 반영됩니다!
        </p>
        <div className="ps-ny-hero__meta">
          <span className="ps-ny-hero__chip">🎊 전 상품 자동 10% 할인</span>
          {remaining && <span className="ps-ny-hero__countdown">⏰ 마감까지 {remaining}</span>}
        </div>
      </div>

      <div className="ps-ny-hero__art" aria-hidden="true">
        <svg viewBox="0 0 184 150" className="ps-ny-hero__svg" focusable="false">
          {/* Golden sunrise horizon */}
          <defs>
            <radialGradient id="psNySun" cx="50%" cy="60%" r="55%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="92" cy="96" r="56" fill="url(#psNySun)" opacity="0.55" />
          <circle cx="92" cy="92" r="32" fill="#fde047" />
          <circle cx="92" cy="92" r="24" fill="#fef9c3" opacity="0.7" />

          {/* Stylized mountain / clouds silhouette */}
          <path d="M14 128 Q54 96 92 114 Q132 94 172 128 Z" fill="#1e1b4b" opacity="0.88" />
          <path d="M22 132 L78 86 L134 132 Z" fill="#312e81" opacity="0.65" />
          <path d="M68 94 L78 86 L88 94 Q78 97 68 94 Z" fill="#ffffff" opacity="0.85" />

          {/* Golden fireworks bursts */}
          <g stroke="#fde047" strokeWidth="2" strokeLinecap="round">
            <line x1="36" y1="22" x2="36" y2="34" />
            <line x1="36" y1="46" x2="36" y2="58" />
            <line x1="18" y1="40" x2="30" y2="40" />
            <line x1="42" y1="40" x2="54" y2="40" />
            <line x1="24" y1="28" x2="31" y2="35" />
            <line x1="41" y1="45" x2="48" y2="52" />
            <line x1="48" y1="28" x2="41" y2="35" />
            <line x1="31" y1="45" x2="24" y2="52" />
          </g>
          <g stroke="#fda4af" strokeWidth="1.8" strokeLinecap="round">
            <line x1="146" y1="18" x2="146" y2="27" />
            <line x1="146" y1="35" x2="146" y2="44" />
            <line x1="133" y1="31" x2="142" y2="31" />
            <line x1="150" y1="31" x2="159" y2="31" />
            <line x1="137" y1="22" x2="143" y2="28" />
            <line x1="149" y1="34" x2="155" y2="40" />
          </g>

          {/* 2027 Emblem */}
          <rect x="48" y="110" width="88" height="28" rx="14" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="92" y="129" textAnchor="middle" fill="#fde047" fontSize="15" fontWeight="900" letterSpacing="2">
            2027
          </text>
        </svg>
        <div className="ps-ny-hero__badge-big">
          <strong>10%</strong>
          <span>OFF</span>
        </div>
      </div>
    </section>
  );
}
