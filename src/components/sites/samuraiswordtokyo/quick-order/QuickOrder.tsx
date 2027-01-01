"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import pokemonData from "../data/quick-order.json";
import onePieceData from "../data/quick-order-onepiece.json";
import { ChristmasHero } from "../ChristmasHero";
import { NewYearHero } from "../NewYearHero";
import { FAMILIES, type Family } from "../families";
import { useFamily } from "../family-context";
import { formatPrice } from "../price";
import { applyShopRules } from "../shop";
import type { Product, ProductGroup } from "../types";
import { NoShrinkModal } from "./NoShrinkModal";
import { ProductRow } from "./ProductRow";
import { Spotlight } from "./Spotlight";

/** Source catalogs per game tab with the owner's rules (sold-out groups) applied; see shop.ts. */
const GROUPS: Record<Family, ProductGroup[]> = {
  pokemon: applyShopRules((pokemonData as { groups: ProductGroup[] }).groups),
  onepiece: applyShopRules((onePieceData as { groups: ProductGroup[] }).groups),
};

/** Family tab labels as the source writes them (the tab font uppercases them). */
const FAMILY_LABEL: Record<Family, string> = { pokemon: "Pokemon", onepiece: "원피스" };

/**
 * Sub-tabs of each game tab. PSA10 (individual graded cards) is not sold on
 * this clone, and the other game tabs (TOP, coupons, Yu-Gi-Oh, Dragon Ball,
 * damaged boxes, PSA10) are removed.
 */
type SubTab = "all" | "box" | "bulk" | "other" | "vintage";

const SUB_TABS: Record<Family, { key: SubTab; label: string; group?: string }[]> = {
  pokemon: [
    { key: "all", label: "전체" },
    { key: "box", label: "박스", group: "pokemon-box" },
    { key: "bulk", label: "벌크", group: "pokemon-bulk" },
    { key: "other", label: "스페셜", group: "pokemon-other" },
    { key: "vintage", label: "빈티지", group: "pokemon-vintage" },
  ],
  onepiece: [
    { key: "all", label: "전체" },
    { key: "box", label: "박스", group: "onepiece-box" },
    { key: "other", label: "스페셜", group: "onepiece-other" },
  ],
};

const LEGACY_GROUP: Record<string, string> = { bulk: "bulk", other: "other", vintage: "vintage" };

const GROUP_LABEL_OVERRIDE: Record<string, string> = {
  "pokemon-vintage": "포켓몬 빈티지",
};

const groupLabel = (g: ProductGroup) => GROUP_LABEL_OVERRIDE[g.id] ?? g.label;

/** Popular Pokemon quick-filter chips (Korean display label, English search key). */
interface PopularChip {
  key: string;
  label: string;
}

const POPULAR: Partial<Record<Family, PopularChip[]>> = {
  pokemon: [
    { key: "Pikachu", label: "피카츄" },
    { key: "Charizard", label: "리자몽" },
    { key: "Mewtwo", label: "뮤츠" },
    { key: "Rayquaza", label: "레쿠쟈" },
    { key: "Mew", label: "뮤" },
    { key: "Umbreon", label: "블래키" },
    { key: "Gengar", label: "팬텀" },
    { key: "Eevee", label: "이브이" },
    { key: "Sylveon", label: "님피아" },
    { key: "Dragonite", label: "망나뇽" },
    { key: "Lucario", label: "루카리오" },
    { key: "Lugia", label: "루기아" },
    { key: "Snorlax", label: "잠만보" },
    { key: "Blastoise", label: "거북왕" },
    { key: "Mimikyu", label: "따라큐" },
    { key: "Arceus", label: "아르세우스" },
    { key: "Psyduck", label: "고라파덕" },
    { key: "Charmander", label: "파이리" },
  ],
};

const SORTS: [string, string][] = [
  ["default", "추천순"],
  ["name-asc", "이름 A-Z"],
  ["name-desc", "이름 Z-A"],
  ["price-asc", "가격 낮은순"],
  ["price-desc", "가격 높은순"],
  ["stock-desc", "재고 많은순"],
];

/** Rows per page: the source loads 24 more each time the group's status line nears the viewport. */
const PAGE = 24;
const LAZY_ROOT_MARGIN = "480px 0px";

const SLIDER_STEPS = 1000;

interface Filters {
  q: string;
  inStock: boolean;
  outStock: boolean;
  min: number;
  max: number;
  sort: string;
  chip: string | null;
}

const EMPTY: Filters = { q: "", inStock: false, outStock: false, min: 0, max: SLIDER_STEPS, sort: "default", chip: null };

/** Non-linear slider: most products are cheap, so the low range gets more travel. Values in JPY. */
const toPrice = (step: number, ceiling: number) => Math.round((ceiling * (step / SLIDER_STEPS) ** 2) / 1000) * 1000;

const hasStock = (p: Product) => p.offers.some((o) => o.stockState === "in");

function matches(p: Product, f: Filters, ceiling: number): boolean {
  const q = f.q.trim().toLowerCase();
  if (q && !p.search.includes(q) && !p.name.toLowerCase().includes(q) && !(p.jan ?? "").includes(q)) return false;
  if (f.chip && !p.search.includes(f.chip.toLowerCase())) return false;
  if (f.inStock && !f.outStock && !hasStock(p)) return false;
  if (f.outStock && !f.inStock && hasStock(p)) return false;
  if (p.priceYen < toPrice(f.min, ceiling)) return false;
  if (f.max < SLIDER_STEPS && p.priceYen > toPrice(f.max, ceiling)) return false;
  return true;
}

function sortRows(rows: Product[], sort: string): Product[] {
  const out = [...rows];
  switch (sort) {
    case "name-asc":
      return out.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return out.sort((a, b) => b.name.localeCompare(a.name));
    case "price-asc":
      return out.sort((a, b) => a.priceYen - b.priceYen);
    case "price-desc":
      return out.sort((a, b) => b.priceYen - a.priceYen);
    case "stock-desc":
      return out.sort((a, b) => b.stockTotal - a.stockTotal);
    default:
      return out;
  }
}

function SortSelect({ value, onChange }: { value: string; onChange: (val: string) => void }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const currentLabel = SORTS.find(([v]) => v === value)?.[1] ?? SORTS[0][1];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="sst-qo__sort ps-sort-wrap">
      <button
        type="button"
        className="ps-sort-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="상품 정렬"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="ps-sort-btn__label">{currentLabel}</span>
        <svg className={`ps-sort-btn__chev${open ? " is-open" : ""}`} viewBox="0 0 24 24" width={14} height={14} aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <ul className="ps-sort-menu" role="listbox" aria-label="정렬 기준">
          {SORTS.map(([v, label]) => (
            <li key={v} role="option" aria-selected={v === value}>
              <button
                type="button"
                className={`ps-sort-option${v === value ? " is-selected" : ""}`}
                onClick={() => {
                  onChange(v);
                  setOpen(false);
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Toolbar({
  family,
  filters,
  setFilters,
  onReset,
  filtered,
  count,
  ceiling,
  popular,
}: {
  family: Family;
  filters: Filters;
  setFilters: (f: Filters) => void;
  onReset: () => void;
  filtered: boolean;
  count: string;
  ceiling: number;
  popular?: PopularChip[];
}) {
  const set = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch });
  const lo = toPrice(filters.min, ceiling);
  const hi = filters.max >= SLIDER_STEPS ? ceiling : toPrice(filters.max, ceiling);
  return (
    <div className="sst-qo__toolbar">
      <div className="ps-toolbar-meta">
        <span className="sst-qo__count">{count}</span>
        {filtered && (
          <button type="button" className="ps-toolbar-reset" onClick={onReset}>
            필터 초기화
          </button>
        )}
      </div>
      <div className="sst-qo__filters">
        <div className="sst-qo__search-wrap">
          <input type="text" className="sst-qo__search" placeholder="상품명 또는 JAN 검색" value={filters.q} onChange={(e) => set({ q: e.target.value })} />
        </div>
        <div className="sst-psa-stock" role="group" aria-label="재고 필터">
          <label className="sst-psa-stock__opt">
            <input type="checkbox" checked={filters.inStock} onChange={(e) => set({ inStock: e.target.checked })} />
            <span>재고 있음</span>
          </label>
          <label className="sst-psa-stock__opt">
            <input type="checkbox" checked={filters.outStock} onChange={(e) => set({ outStock: e.target.checked })} />
            <span>품절</span>
          </label>
        </div>
        <div className="sst-psa-price">
          <div className="sst-psa-price__head">
            <span className="sst-psa-price__label">가격대</span>
            <span className="sst-psa-price__range">
              {formatPrice(lo, family)} – {formatPrice(hi, family)}
            </span>
          </div>
          <div className="sst-psa-price__track">
            <div
              className="sst-psa-price__fill"
              style={{ left: `${(filters.min / SLIDER_STEPS) * 100}%`, right: `${100 - (filters.max / SLIDER_STEPS) * 100}%` }}
            />
            <input
              type="range"
              min={0}
              max={SLIDER_STEPS}
              value={filters.min}
              aria-label="최소 가격"
              onChange={(e) => set({ min: Math.min(Number(e.target.value), filters.max) })}
            />
            <input
              type="range"
              min={0}
              max={SLIDER_STEPS}
              value={filters.max}
              aria-label="최대 가격"
              onChange={(e) => set({ max: Math.max(Number(e.target.value), filters.min) })}
            />
          </div>
        </div>
        <SortSelect value={filters.sort} onChange={(sort) => set({ sort })} />
      </div>
      {popular && (
        <div className="sst-box-pop" role="group" aria-label="인기 포켓몬">
          <span className="sst-box-pop__label">인기 포켓몬</span>
          <div className="sst-box-pop__chips">
            {popular.map((chip) => (
              <button
                key={chip.key}
                className="sst-box-pop__chip"
                type="button"
                aria-current={filters.chip === chip.key ? "true" : undefined}
                onClick={() => set({ chip: filters.chip === chip.key ? null : chip.key })}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Status line under a group; loads the next page when it comes within 480px of the viewport. */
function LazyStatus({ loaded, total, onMore }: { loaded: number; total: number; onMore: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMoreRef = useRef(onMore);
  const hasMore = loaded < total;
  useEffect(() => {
    onMoreRef.current = onMore;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || !hasMore) return;
    // Re-observed after each page, so a status line still in range loads the next one too.
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && onMoreRef.current(), { rootMargin: LAZY_ROOT_MARGIN });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loaded]);
  return (
    <div className="sst-qo__lazy" data-lazy-status="" ref={ref}>
      {hasMore ? `스크롤하면 더 많은 상품이 표시됩니다 (${loaded} / ${total}개 표시 중)` : ""}
    </div>
  );
}

export function QuickOrder() {
  const { family, setFamily } = useFamily();
  const [sub, setSub] = useState<SubTab>("all");
  const [filters, setFiltersState] = useState<Filters>(EMPTY);
  const [limits, setLimits] = useState<Record<string, number>>({});
  const [noShrinkOpen, setNoShrinkOpen] = useState(false);

  const setFilters = (f: Filters) => {
    setFiltersState(f);
    setLimits({});
  };

  const subTabs = SUB_TABS[family];
  const activeGroup = subTabs.find((t) => t.key === sub)?.group;
  const visibleGroups = useMemo(
    () => (activeGroup ? GROUPS[family].filter((g) => g.id === activeGroup) : GROUPS[family]),
    [family, activeGroup],
  );
  // Slider ceiling (JPY): the highest price in view, rounded up to ¥10,000 like the source.
  const ceiling = useMemo(() => {
    const top = Math.max(0, ...visibleGroups.flatMap((g) => g.rows.map((r) => r.priceYen)));
    return Math.ceil(top / 10000) * 10000;
  }, [visibleGroups]);

  const rendered = visibleGroups.map((g) => {
    const list = sortRows(g.rows.filter((r) => matches(r, filters, ceiling)), filters.sort);
    const limit = limits[g.id] ?? PAGE;
    const loaded = Math.min(limit, list.length);
    // "전체" hides rows that already appear in Preorder/HOT.
    const rows = list.slice(0, loaded).filter((r) => sub !== "all" || !r.dupOfFeatured);
    const total = sub === "all" ? list.filter((r) => !r.dupOfFeatured).length : list.length;
    return { group: g, rows, loaded, listLength: list.length, total };
  });

  const shown = rendered.reduce((n, r) => n + r.rows.length, 0);
  const total = rendered.reduce((n, r) => n + r.total, 0);
  const count = shown === total ? `${total}개 상품` : `${shown} / ${total}개 상품`;
  const filtered = JSON.stringify(filters) !== JSON.stringify(EMPTY);

  const switchSub = (key: SubTab) => {
    setSub(key);
    setFilters(EMPTY);
  };

  const switchFamily = (f: Family) => {
    setFamily(f);
    switchSub("all");
  };

  return (
    <section id="quick-order" className="sst-qo sst-qo--pin-preorder" data-active-tab={family} data-qo-mode="order" data-sst-qo-cart-context="normal">
      <div className="sst-qo__inner">
        <div className="sst-qo__layout">
          <div className="sst-qo__main">
            <ChristmasHero />
            <NewYearHero />
            <div className="sst-qo__tabs sst-qo__tabs--family" role="tablist" data-qo-family-tabs="" data-sst-fade="1">
              {FAMILIES.map((f) => (
                <button
                  key={f}
                  type="button"
                  className="sst-qo__tab sst-qo__tab--family"
                  data-tab={f}
                  data-qo-family-tab={f}
                  aria-pressed={family === f}
                  onClick={() => switchFamily(f)}
                >
                  {FAMILY_LABEL[f]}
                </button>
              ))}
            </div>
            <div className="sst-qo__tabs sst-qo__tabs--subgroup" role="tablist" data-qo-subgroup-tabs="">
              {subTabs.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className="sst-qo__tab sst-qo__tab--subgroup"
                  data-qo-family={family}
                  data-qo-subgroup-tab={t.key}
                  aria-pressed={sub === t.key}
                  onClick={() => switchSub(t.key)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {/* Owner's spotlight banner (shop.ts): Pokemon "전체" and "박스" only. */}
            {family === "pokemon" && (sub === "all" || sub === "box") && <Spotlight />}

            <div className="sst-qo__group sst-psa-price-on sst-psa-stock-on sst-box-tb ps-toolbar-shell">
              <Toolbar
                family={family}
                filters={filters}
                setFilters={setFilters}
                onReset={() => setFilters(EMPTY)}
                filtered={filtered}
                count={count}
                ceiling={ceiling}
                popular={POPULAR[family]}
              />
            </div>

            {sub === "all" && !filtered && rendered.length > 1 && (
              <nav className="ps-section-jump" aria-label="섹션 바로가기">
                {rendered
                  .filter((r) => r.total > 0)
                  .map(({ group: g, total: groupTotal }) => (
                    <a key={g.id} href={`#group-${g.id}`} className="ps-section-jump__pill">
                      <span>{groupLabel(g)}</span>
                      <span className="ps-section-jump__count">{groupTotal}</span>
                    </a>
                  ))}
              </nav>
            )}

            {filtered && total === 0 && (
              <div className="ps-global-empty" role="status">
                <p className="ps-global-empty__title">선택한 조건에 일치하는 상품이 없습니다.</p>
                <p className="ps-global-empty__sub">검색어, 가격대 또는 재고 필터를 조정해 보세요.</p>
                <button type="button" className="ps-global-empty__btn" onClick={() => setFilters(EMPTY)}>
                  필터 초기화
                </button>
              </div>
            )}

            {rendered
              .filter((item) => !filtered || item.rows.length > 0)
              .map(({ group: g, rows, loaded, listLength }) => {
                const classes = ["sst-qo__group", ...(g.classes ?? "").split(" ").filter(Boolean), "sst-psa-price-on", "sst-psa-stock-on", "sst-box-tb", sub === "all" ? "sst-qo-in-all" : ""]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <div
                    key={g.id}
                    id={`group-${g.id}`}
                    className={classes}
                    data-group={g.id}
                    data-qo-family={family}
                    data-qo-subgroup={g.subgroup}
                    data-qo-legacy-group={LEGACY_GROUP[g.subgroup] ?? family}
                    data-qo-preorder-group={g.subgroup === "preorder" ? 1 : undefined}
                  >
                    <p className="sst-qo__label" hidden={sub !== "all"}>
                      {groupLabel(g)}
                    </p>
                    <div className="sst-qo__table-wrap">
                      <table className="sst-qo__table">
                        <thead>
                          <tr>
                            <th>상품</th>
                            <th>밀봉</th>
                            <th>슈링크 없음</th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((p) => (
                            // One product can be listed once per variant (e.g. card only / with magazine).
                            <ProductRow
                              key={`${p.key}:${p.offers.map((o) => o.variantId).join("-")}`}
                              product={p}
                              onNoShrinkInfo={() => setNoShrinkOpen(true)}
                            />
                          ))}
                        </tbody>
                      </table>
                      {rows.length === 0 && !filtered && <div className="sst-qo__empty">표시할 상품이 없습니다.</div>}
                    </div>
                    {g.subgroup !== "preorder" && (
                      <LazyStatus
                        loaded={loaded}
                        total={listLength}
                        onMore={() => setLimits((prev) => ({ ...prev, [g.id]: (prev[g.id] ?? PAGE) + PAGE }))}
                      />
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      </div>
      <NoShrinkModal open={noShrinkOpen} onClose={() => setNoShrinkOpen(false)} />
    </section>
  );
}
