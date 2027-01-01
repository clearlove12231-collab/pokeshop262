"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { NEWYEAR_DISCOUNT_PERCENT, NEWYEAR_END_MS, NEWYEAR_PERIOD_LABEL, isNewYearSaleActive } from "./newyear";

interface SparkleSpec {
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  glyph: string;
  tone: "gold" | "rose" | "champagne";
}

const SPARKLES: SparkleSpec[] = [
  { left: "4%", size: "12px", duration: "13s", delay: "-2s", opacity: 0.55, drift: "20px", glyph: "✦", tone: "gold" },
  { left: "10%", size: "10px", duration: "17s", delay: "-8s", opacity: 0.42, drift: "-16px", glyph: "✧", tone: "champagne" },
  { left: "17%", size: "14px", duration: "14s", delay: "-4s", opacity: 0.5, drift: "24px", glyph: "✦", tone: "gold" },
  { left: "24%", size: "9px", duration: "19s", delay: "-11s", opacity: 0.4, drift: "-18px", glyph: "◆", tone: "rose" },
  { left: "31%", size: "13px", duration: "12.5s", delay: "-1s", opacity: 0.48, drift: "18px", glyph: "✧", tone: "gold" },
  { left: "39%", size: "11px", duration: "16s", delay: "-7s", opacity: 0.42, drift: "-15px", glyph: "✦", tone: "champagne" },
  { left: "47%", size: "15px", duration: "15s", delay: "-10s", opacity: 0.46, drift: "22px", glyph: "✦", tone: "gold" },
  { left: "55%", size: "10px", duration: "18s", delay: "-3s", opacity: 0.38, drift: "-20px", glyph: "◆", tone: "rose" },
  { left: "63%", size: "13px", duration: "13.5s", delay: "-9s", opacity: 0.5, drift: "16px", glyph: "✧", tone: "gold" },
  { left: "71%", size: "11px", duration: "17.5s", delay: "-14s", opacity: 0.42, drift: "-18px", glyph: "✦", tone: "champagne" },
  { left: "79%", size: "14px", duration: "14.5s", delay: "-5s", opacity: 0.52, drift: "20px", glyph: "✦", tone: "gold" },
  { left: "87%", size: "10px", duration: "16.5s", delay: "-12s", opacity: 0.4, drift: "-16px", glyph: "◆", tone: "rose" },
  { left: "94%", size: "13px", duration: "13s", delay: "-6s", opacity: 0.48, drift: "14px", glyph: "✧", tone: "gold" },
];

export function formatNewYearRemaining(nowMs: number): string | null {
  const diff = NEWYEAR_END_MS - nowMs;
  if (diff <= 0) return null;
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${days}일 ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}

export function useNewYearCountdown(): string | null {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setText(formatNewYearRemaining(Date.now()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return text;
}

export function NewYearAtmosphere() {
  const active = isNewYearSaleActive();
  const [sparklesOn, setSparklesOn] = useState(true);
  const remaining = useNewYearCountdown();

  if (!active) return null;

  return (
    <>
      <div className="ps-ny-ribbon" role="region" aria-label="2027 새해 세일 안내">
        <div className="ps-ny-ribbon__inner">
          <div className="ps-ny-ribbon__copy">
            <span className="ps-ny-ribbon__tag">HAPPY NEW YEAR 2027</span>
            <span className="ps-ny-ribbon__msg">
              새해 기념 전품목 <strong>{NEWYEAR_DISCOUNT_PERCENT}% 즉시 할인</strong> · {NEWYEAR_PERIOD_LABEL} (1주일간)
            </span>
            {remaining && <span className="ps-ny-ribbon__timer">종료까지 {remaining}</span>}
          </div>
          <button
            type="button"
            className="ps-ny-sparkle-toggle"
            aria-pressed={sparklesOn}
            onClick={() => setSparklesOn((v) => !v)}
          >
            ✦ 반짝임 {sparklesOn ? "끄기" : "켜기"}
          </button>
        </div>
      </div>

      {sparklesOn && (
        <div className="ps-sparkle-layer" aria-hidden="true">
          {SPARKLES.map((s, i) => (
            <span
              key={i}
              className={`ps-sparkle ps-sparkle--${s.tone}`}
              style={
                {
                  left: s.left,
                  fontSize: s.size,
                  animationDuration: s.duration,
                  animationDelay: s.delay,
                  opacity: s.opacity,
                  "--ps-drift": s.drift,
                } as CSSProperties
              }
            >
              {s.glyph}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
