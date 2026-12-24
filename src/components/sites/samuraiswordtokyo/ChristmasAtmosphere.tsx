"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { CHRISTMAS_DISCOUNT_PERCENT, CHRISTMAS_END_MS, CHRISTMAS_PERIOD_LABEL, isChristmasSaleActive } from "./christmas";

interface SnowflakeSpec {
  left: string;
  size: string;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  glyph: string;
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { left: "3%", size: "13px", duration: "13s", delay: "-2s", opacity: 0.55, drift: "22px", glyph: "❄" },
  { left: "8%", size: "10px", duration: "17s", delay: "-9s", opacity: 0.4, drift: "-18px", glyph: "❅" },
  { left: "14%", size: "15px", duration: "14s", delay: "-5s", opacity: 0.5, drift: "26px", glyph: "❄" },
  { left: "20%", size: "11px", duration: "19s", delay: "-12s", opacity: 0.35, drift: "-20px", glyph: "•" },
  { left: "26%", size: "14px", duration: "12s", delay: "-1s", opacity: 0.5, drift: "18px", glyph: "❅" },
  { left: "32%", size: "9px", duration: "16s", delay: "-7s", opacity: 0.4, drift: "-15px", glyph: "❄" },
  { left: "38%", size: "16px", duration: "15s", delay: "-11s", opacity: 0.45, drift: "24px", glyph: "❄" },
  { left: "44%", size: "10px", duration: "18s", delay: "-4s", opacity: 0.35, drift: "-22px", glyph: "❅" },
  { left: "50%", size: "13px", duration: "13.5s", delay: "-8s", opacity: 0.5, drift: "16px", glyph: "❄" },
  { left: "56%", size: "11px", duration: "20s", delay: "-15s", opacity: 0.38, drift: "-19px", glyph: "•" },
  { left: "62%", size: "15px", duration: "14.5s", delay: "-3s", opacity: 0.52, drift: "20px", glyph: "❅" },
  { left: "68%", size: "10px", duration: "16.5s", delay: "-10s", opacity: 0.4, drift: "-16px", glyph: "❄" },
  { left: "74%", size: "14px", duration: "12.5s", delay: "-6s", opacity: 0.48, drift: "24px", glyph: "❄" },
  { left: "80%", size: "12px", duration: "17.5s", delay: "-13s", opacity: 0.42, drift: "-21px", glyph: "❅" },
  { left: "86%", size: "16px", duration: "15.5s", delay: "-2.5s", opacity: 0.5, drift: "18px", glyph: "❄" },
  { left: "92%", size: "11px", duration: "18.5s", delay: "-9.5s", opacity: 0.38, drift: "-18px", glyph: "❅" },
  { left: "97%", size: "13px", duration: "14s", delay: "-5.5s", opacity: 0.46, drift: "14px", glyph: "❄" },
];

export function formatRemaining(nowMs: number): string | null {
  const diff = CHRISTMAS_END_MS - nowMs;
  if (diff <= 0) return null;
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${days}일 ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
}

export function useChristmasCountdown(): string | null {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setText(formatRemaining(Date.now()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return text;
}

export function ChristmasAtmosphere() {
  const active = isChristmasSaleActive();
  const [snowOn, setSnowOn] = useState(true);
  const remaining = useChristmasCountdown();

  if (!active) return null;

  return (
    <>
      <div className="ps-xmas-ribbon" role="region" aria-label="크리스마스 세일 안내">
        <div className="ps-xmas-ribbon__inner">
          <div className="ps-xmas-ribbon__copy">
            <span className="ps-xmas-ribbon__tag">MERRY CHRISTMAS</span>
            <span className="ps-xmas-ribbon__msg">
              전품목 <strong>{CHRISTMAS_DISCOUNT_PERCENT}% 즉시 할인</strong> · {CHRISTMAS_PERIOD_LABEL} (1주일간)
            </span>
            {remaining && <span className="ps-xmas-ribbon__timer">종료까지 {remaining}</span>}
          </div>
          <button
            type="button"
            className="ps-xmas-snow-toggle"
            aria-pressed={snowOn}
            onClick={() => setSnowOn((v) => !v)}
          >
            ❄ 눈 {snowOn ? "끄기" : "켜기"}
          </button>
        </div>
      </div>

      {snowOn && (
        <div className="ps-snow-layer" aria-hidden="true">
          {SNOWFLAKES.map((f, i) => (
            <span
              key={i}
              className="ps-snowflake"
              style={
                {
                  left: f.left,
                  fontSize: f.size,
                  animationDuration: f.duration,
                  animationDelay: f.delay,
                  opacity: f.opacity,
                  "--ps-drift": f.drift,
                } as CSSProperties
              }
            >
              {f.glyph}
            </span>
          ))}
        </div>
      )}
    </>
  );
}
