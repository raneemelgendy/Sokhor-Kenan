import React, { useMemo } from 'react';
import { Search, MessageCircle, X } from 'lucide-react';
import { CATEGORIES, MAINTENANCE_ITEMS } from '../data/content';

export default function ProductsSection({
  t,
  lang,
  activeCat,
  query,
  onSelectCat,
  onQueryChange,
  onInquireProduct,
}) {
  const L = lang === 'ar' ? 0 : 1;

  const totalItems = useMemo(
    () => CATEGORIES.reduce((sum, c) => sum + c.items.length, 0),
    []
  );

  const tabs = useMemo(() => {
    return [
      { id: 'all', name: t.all, count: totalItems },
      ...[...CATEGORIES].reverse().map((c) => ({
        id: c.id,
        name: c.n[L],
        count: c.items.length,
      })),
    ];
  }, [L, t.all, totalItems]);

  const trimmedQuery = query.trim().toLowerCase();

  const products = useMemo(() => {
    const list = [];
    [...CATEGORIES].reverse().forEach((c) => {
      c.items.forEach((item, i) => {
        const match = trimmedQuery
          ? `${item.ar} ${item.en} ${c.n[0]} ${c.n[1]}`.toLowerCase().includes(trimmedQuery)
          : activeCat === 'all' || activeCat === c.id;
        if (match) {
          list.push({
            key: `${c.id}-${i}`,
            catId: c.id,
            name: item[lang],
            photo: item.photo,
            section: c.n[L],
            icon: item.svg || c.icon,
            no: String(i + 1).padStart(2, '0'),
            angle: c.angle,
          });
        }
      });
    });
    return list;
  }, [activeCat, lang, L, trimmedQuery]);

  const featuredCat = !trimmedQuery ? CATEGORIES.find((c) => c.id === activeCat) : null;

  const resultLine = trimmedQuery
    ? `${t.resultsWord} ${products.length}`
    : t.sectionsWord;

  return (
    <main id="sk-products" className="sk-wrap pt-20 pb-8 flex flex-col gap-7">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="sk-kicker text-[15px]">{resultLine}</p>
          <h2 className="text-[clamp(32px,4.4vw,52px)] font-bold">{t.productsTitle}</h2>
        </div>

        <label className="sk-search">
          <Search size={20} strokeWidth={1.8} className="text-[var(--muted)] shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t.searchPh}
            aria-label={t.searchPh}
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="text-[var(--muted)] hover:text-[var(--ink)] p-1"
            >
              <X size={16} />
            </button>
          )}
        </label>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.sections}>
        {tabs.map((tab) => {
          const on = !trimmedQuery && activeCat === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className="sk-tab text-[14.5px]"
              onClick={() => onSelectCat(tab.id)}
              aria-pressed={on}
            >
              <span>{tab.name}</span>
              <small className="opacity-75 text-[12px] font-semibold">{tab.count}</small>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div
        key={`${activeCat}-${trimmedQuery}`}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {featuredCat && (
          <div className="sk-feature col-span-2 sk-fade-in">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="feat-bg absolute -end-7 -top-5 w-56 h-56 opacity-20 pointer-events-none"
            >
              <path d={featuredCat.icon} />
            </svg>
            <p className="text-[#f3e9de] font-semibold text-sm relative">
              {L === 0
                ? `${featuredCat.items.length} ${t.itemsWord}`
                : `${featuredCat.items.length} ${t.itemsWord}`}
            </p>
            <div className="flex flex-col gap-2 relative">
              <h3 className="text-[clamp(28px,3.6vw,42px)] font-bold">
                {featuredCat.n[L]}
              </h3>
              <p className="max-w-[42ch] text-[#f3e9de]/90 text-[15.5px]">
                {featuredCat.d[L]}
              </p>
            </div>
          </div>
        )}

        {products.map((p, idx) => (
          <article
            key={p.key}
            className="sk-card sk-fade-in group"
            style={{ animationDelay: `${Math.min(idx, 10) * 40}ms` }}
          >
            <div
              className="sk-tile"
              style={{
                backgroundImage: `repeating-linear-gradient(${p.angle}deg, var(--tex) 0 2px, transparent 2px 13px)`,
              }}
            >
              {p.photo ? (
                <img
                  src={p.photo}
                  alt={p.name}
                  loading="lazy"
                  className="sk-photo"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="relative w-[84px] h-[84px] sm:w-[100px] sm:h-[100px] border-[1.5px] border-current rounded-[24px] rotate-45 flex items-center justify-center bg-[var(--surface)] transition-all duration-500 group-hover:rotate-[135deg] group-hover:rounded-full"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-10 h-10 sm:w-12 sm:h-12 -rotate-45 transition-transform duration-500 group-hover:-rotate-[135deg] group-hover:scale-110"
                  >
                    <path d={p.icon} />
                  </svg>
                </span>
              )}

              <span className="sk-no sk-display">{p.no}</span>

              <button
                type="button"
                onClick={() => onInquireProduct(p.name, p.catId)}
                className="sk-card-cta inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--btn)] text-[var(--btnink)] text-xs font-semibold shadow-lg hover:brightness-110"
              >
                <MessageCircle size={13} />
                <span>{t.inquireItem}</span>
              </button>
            </div>

            <div className="sk-body gap-1">
              <h3 className="text-[16px] sm:text-[18px] font-bold leading-snug mb-1">
                {p.name}
              </h3>
              <p className="text-[13px] text-[var(--muted)] mb-3">{p.section}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Empty Search State */}
      {products.length === 0 && (
        <div className="border border-dashed border-[var(--line)] rounded-3xl p-10 text-center flex flex-col items-center gap-4 bg-[var(--surface)]/50">
          <p className="text-[var(--muted)] max-w-md">{t.noResults}</p>
          <a href="#sk-contact" className="sk-btn">
            {t.askUs}
          </a>
        </div>
      )}

      {/* Maintenance Products Strip */}
      <h3 className="reveal text-[28px] font-bold pt-8">{t.maintTitle}</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MAINTENANCE_ITEMS.map((item, i) => (
          <div
            key={i}
            className="reveal bg-[var(--tile)] border border-[var(--line)] rounded-[20px] p-6 flex items-center gap-4 transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--brown)]"
          >
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 flex-none bg-[var(--brown)] rotate-45"
            />
            <p className="font-semibold text-[18px]">{item[L]}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
