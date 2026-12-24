"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export function NoShrinkModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="ps-info-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ps-info-modal__panel" role="dialog" aria-modal="true" aria-labelledby="ps-noshrink-title">
        <button ref={closeRef} type="button" className="ps-info-modal__close" aria-label="닫기" onClick={onClose}>
          ×
        </button>
        <span className="ps-info-modal__eyebrow">옵션 안내</span>
        <h3 id="ps-noshrink-title" className="ps-info-modal__title">
          슈링크 없음(No Shrink)이란?
        </h3>
        <p className="ps-info-modal__desc">
          일본 현지 공식 판매처(포켓몬센터, 가전양판점 등)에서 리셀 방지 정책에 따라 <strong>계산 시 겉 비닐(슈링크)만 제거된 100% 정품 미개봉 박스</strong>입니다.
        </p>
        <ul className="ps-info-modal__list">
          <li>
            <strong>동일한 구성 &amp; 봉입률:</strong> 내부 부스터 팩 수량과 레어 카드 봉입률은 밀봉(슈링크 있음) 박스와 완전히 동일합니다.
          </li>
          <li>
            <strong>합리적인 가격:</strong> 겉 비닐이 없는 대신 밀봉 박스보다 더 저렴하게 구매하실 수 있어 직접 개봉용으로 인기가 높습니다.
          </li>
          <li>
            <strong>소장용 추천:</strong> 미개봉 박스 그대로 전시·소장하시려는 경우 <strong>밀봉</strong> 옵션을 권장합니다.
          </li>
        </ul>
        <button type="button" className="ps-info-modal__ok" onClick={onClose}>
          확인했습니다
        </button>
      </div>
    </div>,
    document.body,
  );
}
