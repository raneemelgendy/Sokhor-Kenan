import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/content';

export default function HeroSection({ t, lang, activeCat, onSelectLayer }) {
  const L = lang === 'ar' ? 0 : 1;
  const sel = CATEGORIES.findIndex((c) => c.id === activeCat);
  const ArrowIcon = L === 0 ? ArrowLeft : ArrowRight;

  return (
    <section
      id="sk-home"
      className="sk-wrap grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-8 lg:gap-10 items-center pt-10 pb-16"
    >
      <div className="reveal from-right flex flex-col gap-6">
        <p className="sk-kicker text-[15px]">{t.kicker}</p>
        <h1 className="text-[clamp(40px,6vw,74px)] font-bold leading-[1.15]">
          {t.h1a}{' '}
          <span className="text-[var(--brown)] block mt-1">{t.h1b}</span>
        </h1>
        <p className="text-[18px] text-[var(--muted)] max-w-[46ch]">{t.sub}</p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href="#sk-products" className="sk-btn">
            {t.browse}
            <ArrowIcon size={18} strokeWidth={2} />
          </a>
          <a href="#sk-about" className="sk-btn sk-ghost">
            {t.aboutBtn}
          </a>
        </div>
      </div>

      <div className="reveal from-left">
        <div className="sk-stage">
          <div className="sk-labels">
            {CATEGORIES.map((c, i) => {
              const on = i === sel;
              const up = sel >= 0 && i < sel ? -38 : 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  className="sk-label"
                  style={{ transform: `translateY(${up}px)` }}
                  onClick={() => onSelectLayer(c.id)}
                  aria-pressed={on}
                >
                  <span>{c.n[L]}</span>
                  <i aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="sk-stack">
            {CATEGORIES.map((c, i) => {
              const on = i === sel;
              const up = sel >= 0 && i < sel ? -38 : 0;
              const side = on ? (L === 0 ? 16 : -16) : 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  className="sk-slab"
                  style={{
                    zIndex: 10 - i,
                    transform: `translate(${side}px, ${up}px)`,
                  }}
                  onClick={() => onSelectLayer(c.id)}
                  aria-pressed={on}
                  aria-label={c.n[L]}
                >
                  <svg viewBox="0 0 360 216" aria-hidden="true">
                    <polygon className="t" points="180,0 360,90 180,180 0,90" />
                    <polygon className="l" points="0,90 180,180 180,216 0,126" />
                    <polygon className="r" points="360,90 180,180 180,216 360,126" />
                    <g
                      className="i"
                      transform="matrix(.894,.447,-.894,.447,180,152)"
                      fill="none"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <g transform="translate(-24,-24) scale(2)">
                        <path d={c.icon} />
                      </g>
                    </g>
                  </svg>
                </button>
              );
            })}
          </div>
        </div>
        <p className="text-center text-[var(--muted)] text-[14px] pt-3">{t.stackHint}</p>
      </div>
    </section>
  );
}
