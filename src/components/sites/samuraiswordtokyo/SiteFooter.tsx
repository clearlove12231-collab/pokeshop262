/* eslint-disable @next/next/no-img-element */
import { CHRISTMAS_DISCOUNT_PERCENT, CHRISTMAS_PERIOD_LABEL, isChristmasSaleActive } from "./christmas";
import { NEWYEAR_DISCOUNT_PERCENT, NEWYEAR_PERIOD_LABEL, isNewYearSaleActive } from "./newyear";
import { INQUIRY_URL, INSTAGRAM_URL, PARTNER_URL } from "./shop";

export function SiteFooter() {
  const xmas = isChristmasSaleActive();
  const ny = isNewYearSaleActive();
  return (
    <footer className="ps-footer" aria-label="스토어 안내">
      <div className="ps-footer__inner">
        {xmas && (
          <div className="ps-footer-xmas">
            <span>🎄 즐거운 크리스마스 보내세요! PokeShop 홀리데이 이벤트 진행 중</span>
            <span>
              <strong>전품목 {CHRISTMAS_DISCOUNT_PERCENT}% 자동 할인</strong> · {CHRISTMAS_PERIOD_LABEL} (1주일간)
            </span>
          </div>
        )}
        {ny && (
          <div className="ps-footer-ny">
            <span>🎊 2027년 새해 복 많이 받으세요! PokeShop 신년 특별 이벤트 진행 중</span>
            <span>
              <strong>전품목 {NEWYEAR_DISCOUNT_PERCENT}% 자동 할인</strong> · {NEWYEAR_PERIOD_LABEL} (1주일간)
            </span>
          </div>
        )}
        <div className="ps-footer__trust">
          <div className="ps-footer__trust-item">
            <span className="ps-footer__trust-icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <strong>100% 정품 보장</strong>
              <p>공식 유통 채널에서 매입한 정품 일본·한국판 TCG 박스만 취급합니다.</p>
            </div>
          </div>
          <div className="ps-footer__trust-item">
            <span className="ps-footer__trust-icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <strong>안전 완충 포장</strong>
              <p>박스 모서리 손상을 최소화하도록 이중 완충재와 전용 박스로 발송합니다.</p>
            </div>
          </div>
          <div className="ps-footer__trust-item">
            <span className="ps-footer__trust-icon" aria-hidden="true">
              ✓
            </span>
            <div>
              <strong>검증된 구매 후기</strong>
              <p>실제 구매 고객들의 포토 리뷰와 평점을 투명하게 공개합니다.</p>
            </div>
          </div>
        </div>

        <div className="ps-footer__grid">
          <div className="ps-footer__brand">
            <a className="ps-footer__logo" href="/ko?qo_tab=pokemon">
              <img src="/images/pokeshop-logo.webp" alt="PokeShop" width={40} height={40} />
              <span>PokeShop</span>
            </a>
            <p className="ps-footer__desc">
              포켓몬 카드·원피스 카드 부스터 박스를 밀봉 및 슈링크 없음 옵션별로 한눈에 비교하고 빠르게 주문할 수 있는 TCG 전문 스토어입니다.
            </p>
          </div>

          <div className="ps-footer__col">
            <h3>카테고리</h3>
            <ul>
              <li>
                <a href="/ko?qo_tab=pokemon">포켓몬 카드 전체</a>
              </li>
              <li>
                <a href="/ko?qo_tab=onepiece">원피스 카드 전체</a>
              </li>
              <li>
                <a href="/ko/pages/reviews-pokemon">포켓몬 고객 리뷰</a>
              </li>
              <li>
                <a href="/ko/pages/reviews-one-piece">원피스 고객 리뷰</a>
              </li>
            </ul>
          </div>

          <div className="ps-footer__col">
            <h3>이용 안내</h3>
            <ul>
              <li>
                <span>밀봉 / 슈링크 없음: 일본 매장 정책상 겉 비닐만 제거된 정품 박스</span>
              </li>
              <li>
                <span>배송·통관: 주문 확인 후 순차 발송 (해외 발송 시 통관 기준 적용)</span>
              </li>
              <li>
                <span>교환·환불: TCG 특성상 개봉 후 단순 변심 반품 불가, 오배송/파손 시 지원</span>
              </li>
            </ul>
          </div>

          <div className="ps-footer__col">
            <h3>공식 채널 &amp; 문의</h3>
            <ul>
              <li>
                <a href={INQUIRY_URL} target="_blank" rel="noopener noreferrer">
                  TikTok 공식 계정 (@pokeshopkr)
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram 공식 계정 (@pokeparcelkr)
                </a>
              </li>
              <li>
                <a href={PARTNER_URL} target="_blank" rel="noopener noreferrer">
                  공식 제휴 판매자 (popyaa)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ps-footer__bottom">
          <p>© {new Date().getFullYear()} PokeShop. All rights reserved.</p>
          <p className="ps-footer__note">
            표시된 포켓몬·원피스 상표 및 이미지의 권리는 각 원저작권자에게 있습니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
