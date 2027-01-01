/* eslint-disable @next/next/no-img-element */
import "./reviews.css";
import "./clone.css";
import "../remodel.css";
import "../christmas.css";
import "../newyear.css";
import { Fragment } from "react";
import { SiteChrome } from "../SiteChrome";
import { RsStars } from "../stars";
import { CATEGORY_ORDER } from "./constants";
import {
  PER_PAGE,
  REVIEW_CATEGORIES,
  STATS as ALL_STATS,
  TOP_PRODUCTS as ALL_TOP_PRODUCTS,
  pageItems,
  reviewsHref as categoryHref,
  selectReviews,
  type Review,
  type ReviewCategory,
  type ReviewQuery,
} from "./query";
import { ReviewLightbox, ReviewSortForm } from "./ReviewsClient";

const fmt = (n: number) => n.toLocaleString("en-US");

/** Filters that chips, bars and the pager carry over (the source keeps photos, stars and sort; not the page). */
const keep = (q: ReviewQuery): Partial<ReviewQuery> => ({ photos: q.photos, stars: q.stars, sort: q.sort });

function Summary({ q, category }: { q: ReviewQuery; category: ReviewCategory }) {
  const STATS = ALL_STATS[category];
  const reviewsHref = (p: Partial<ReviewQuery>) => categoryHref(category, p);
  return (
    <div className="sst-rvp-summary">
      <div className="sst-rvp-summary__avg">
        <span className="sst-rvp-avg-num">{STATS.avgText}</span>
        <RsStars avg={STATS.avg} label={`5 중에서 ${STATS.avgText}로 평가됨`} />
        <span className="sst-rvp-count">리뷰 {fmt(STATS.total)}개 기준</span>
      </div>
      <div className="sst-rvp-bars" aria-label="별점 분포">
        {[5, 4, 3, 2, 1].map((s) => (
          <a key={s} className="sst-rvp-bar-row" rel="nofollow" href={reviewsHref({ ...keep(q), stars: q.stars === s ? undefined : s })}>
            <span className="sst-rvp-bar__star">별 {s}개</span>
            <span className="sst-rvp-bar">
              <span className="sst-rvp-bar__fill" style={{ width: `${STATS.total ? Math.round((STATS.stars[s] / STATS.total) * 100) : 0}%` }} />
            </span>
            <span className="sst-rvp-bar__n">{fmt(STATS.stars[s])}</span>
          </a>
        ))}
      </div>
      <ul className="sst-rvp-facts">
        <li>사진 있는 리뷰 {fmt(STATS.photos)}개</li>
        <li>리뷰된 상품 {fmt(STATS.products)}개</li>
      </ul>
    </div>
  );
}

/** "리뷰가 많은 상품". Product pages are not part of the clone, so the cards are not links. */
function TopProducts({ category }: { category: ReviewCategory }) {
  return (
    <section className="sst-rvp-products">
      <h2 className="sst-rvp-h2">리뷰가 많은 상품</h2>
      <div className="sst-rvp-products__rail">
        {ALL_TOP_PRODUCTS[category].map((p) => (
          <div key={p.name} className="sst-rvp-product-card">
            <img src={p.img} width={64} height={64} alt="" loading="lazy" decoding="async" />
            <span className="sst-rvp-product-card__name">{p.name}</span>
            <span className="sst-rvp-product-card__meta">
              <RsStars avg={p.avg} label={`5 중에서 ${p.avg.toFixed(1)}로 평가됨`} />
              <span className="sst-rvp-product-card__count">리뷰 {fmt(p.count)}개</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Toolbar({ q, total, category }: { q: ReviewQuery; total: number; category: ReviewCategory }) {
  const STATS = ALL_STATS[category];
  const reviewsHref = (p: Partial<ReviewQuery>) => categoryHref(category, p);
  return (
    <div className="sst-rvp-toolbar">
      {/* Only Pokemon and One Piece are cloned; the other category chips (전체, PSA 10, 기타 상품) are removed. */}
      <nav className="sst-rvp-chips" aria-label="리뷰">
        {CATEGORY_ORDER.map((c) =>
          c === category ? (
            <a key={c} className="sst-tag-btn active" aria-current="true" href={reviewsHref(keep(q))}>
              {REVIEW_CATEGORIES[c].chip} <span className="sst-rvp-chip__n">({fmt(ALL_STATS[c].total)})</span>
            </a>
          ) : (
            <a key={c} className="sst-tag-btn" href={REVIEW_CATEGORIES[c].path}>
              {REVIEW_CATEGORIES[c].chip} <span className="sst-rvp-chip__n">({fmt(ALL_STATS[c].total)})</span>
            </a>
          ),
        )}
        <a
          className={`sst-tag-btn sst-rvp-chip--photos${q.photos ? " active" : ""}`}
          aria-current={q.photos || undefined}
          rel="nofollow"
          href={reviewsHref({ ...keep(q), photos: !q.photos })}
        >
          사진 있음 <span className="sst-rvp-chip__n">({fmt(STATS.photos)})</span>
        </a>
      </nav>
      <nav className="sst-rvp-chips sst-rvp-chips--stars" aria-label="별점으로 필터">
        <a className={`sst-tag-btn${!q.stars ? " active" : ""}`} rel="nofollow" aria-current={!q.stars || undefined} href={reviewsHref({ ...keep(q), stars: undefined })}>
          전체 별점
        </a>
        {[5, 4, 3, 2, 1].map((s) => (
          <a
            key={s}
            className={`sst-tag-btn sst-rvp-chip--star${q.stars === s ? " active" : ""}`}
            rel="nofollow"
            aria-current={q.stars === s || undefined}
            href={reviewsHref({ ...keep(q), stars: q.stars === s ? undefined : s })}
            aria-label={`별 ${s}개`}
          >
            <span className="sst-rvp-chip__star" aria-hidden="true">
              {s} ★
            </span>{" "}
            <span className="sst-rvp-chip__n">({fmt(STATS.stars[s])})</span>
          </a>
        ))}
      </nav>
      <ReviewSortForm category={category} sort={q.sort} photos={q.photos} stars={q.stars} />
      <span className="sst-rvp-total woocommerce-result-count">리뷰 {fmt(total)}개</span>
      <a className="sst-rvp-clear" href={reviewsHref({})}>
        필터 초기화
      </a>
    </div>
  );
}

function ReviewItem({ r, index }: { r: Review; index: number }) {
  const parity = index % 2 === 0 ? "even thread-even" : "odd alt thread-odd thread-alt";
  return (
    <li className={`review byuser ${parity} depth-1`} id={`li-comment-${r.id}`}>
      <div id={`comment-${r.id}`} className="comment_container">
        <div className="comment-text">
          {/* On the source this links to the product page ("상품 보기 →"), which is not cloned. */}
          <div className="sst-rvp-product" aria-label="리뷰 대상 상품">
            <img src={r.product.img} width={40} height={40} alt="" loading="lazy" decoding="async" />
            <span className="sst-rvp-product__name">{r.product.name}</span>
          </div>
          {r.also && r.also.length > 0 && <p className="sst-rvp-also">함께 리뷰한 상품: {r.also.join(", ")}</p>}
          <div className="star-rating" role="img" aria-label={`5 중에서 ${r.rating}로 평가됨`}>
            <span style={{ width: `${(r.rating / 5) * 100}%` }}>
              5 중에서 <strong className="rating">{r.rating}</strong>로 평가됨
            </span>
          </div>{" "}
          <p className="meta">
            <strong className="woocommerce-review__author">{r.author} </strong>{" "}
            {r.verified && <em className="woocommerce-review__verified verified">(인증된 구매자)</em>}{" "}
            <span className="woocommerce-review__dash">–</span>{" "}
            <time className="woocommerce-review__published-date" dateTime={r.datetime}>
              {r.date}
            </time>
          </p>
          <div className="description">
            {r.text.map((t, i) => (
              <p key={i}>
                {t.split("\n").map((line, j) => (
                  <Fragment key={j}>
                    {j > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
            ))}
            {r.media && (
              <div className="sst-review-media" role="group" aria-label="이 리뷰의 사진 및 동영상">
                <div className="sst-review-media__grid">
                  {r.media.map((m) => (
                    <button key={m.thumb} type="button" className="sst-review-media__thumb" data-full={m.full}>
                      <img width={150} height={150} src={m.thumb} className="sst-review-media__img" alt="리뷰 사진" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

function Pager({ q, pages, category }: { q: ReviewQuery; pages: number; category: ReviewCategory }) {
  if (pages <= 1) return null;
  const at = (page: number) => categoryHref(category, { ...keep(q), page });
  return (
    <nav className="woocommerce-pagination sst-rvp-pager" aria-label={`${q.page} / ${pages} 페이지`}>
      <ul className="page-numbers">
        {q.page > 1 && (
          <li>
            <a className="prev page-numbers" href={at(q.page - 1)}>
              이전
            </a>
          </li>
        )}
        {pageItems(q.page, pages).map((item, i) => (
          <li key={i}>
            {item === "dots" ? (
              <span className="page-numbers dots">…</span>
            ) : item === q.page ? (
              <span aria-current="page" className="page-numbers current">
                {item}
              </span>
            ) : (
              <a className="page-numbers" href={at(item)}>
                {item}
              </a>
            )}
          </li>
        ))}
        {q.page < pages && (
          <li>
            <a className="next page-numbers" href={at(q.page + 1)}>
              다음
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
}

/**
 * /ko/pages/reviews-pokemon and /ko/pages/reviews-one-piece — filters, sort and pages are
 * driven by the URL like the source. Removed (they lead to the source store): "← 전체 고객
 * 리뷰 보기", the other category chips, product links and the "카테고리별 쇼핑" buttons.
 */
export function ReviewsPage({ category, query }: { category: ReviewCategory; query: ReviewQuery }) {
  const info = REVIEW_CATEGORIES[category];
  const all = selectReviews(category, query);
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const q = { ...query, page: Math.min(query.page, pages) };
  const shown = all.slice((q.page - 1) * PER_PAGE, q.page * PER_PAGE);

  return (
    <SiteChrome>
      <main className="sst-main sst-static-main">
        <div className="sst-container">
          <article className="sst-page">
            <nav className="sst-page-breadcrumb" aria-label="브레드크럼">
              <a href={`/ko?qo_tab=${info.family}`}>홈</a> <span aria-hidden="true">/</span> <span>{info.title}</span>
            </nav>
            <header className="sst-page-header">
              <h1>{info.title}</h1>
            </header>
            <div className="sst-page-content">
              <section className="sst-rvp" id="sst-rvp" data-sst-rvp="0.2.0">
                <p className="sst-rvp-intro">
                  이 페이지의 리뷰는 PokeShop에서 해당 상품을 구매한 고객이 작성했습니다. 개인정보 보호를 위해 이름은 줄여서 표시하며, 사진과 영상은 리뷰 작성자가 공유한 것입니다.
                </p>
                <Summary q={q} category={category} />
                <div className="sst-review-disclosure">
                  <p className="sst-review-disclosure__main">
                    일부 리뷰는 이용 경험을 공유하고 10포인트(사진이나 동영상을 첨부한 경우 20포인트)를 받은 고객이 작성한 것입니다. 포인트는 별점에 관계없이 모든 리뷰에 동일하게 지급됩니다.
                  </p>
                  <p className="sst-review-disclosure__note">리뷰는 검토 후 게시됩니다.</p>
                </div>
                <TopProducts category={category} />
                <Toolbar q={q} total={all.length} category={category} />
                <div className="woocommerce-Reviews sst-rvp-list" id="reviews">
                  <ol className="commentlist">
                    {shown.map((r, i) => (
                      <ReviewItem key={r.id} r={r} index={i} />
                    ))}
                  </ol>
                </div>
                <Pager q={q} pages={pages} category={category} />
              </section>
            </div>
          </article>
        </div>
      </main>
      <ReviewLightbox />
    </SiteChrome>
  );
}
