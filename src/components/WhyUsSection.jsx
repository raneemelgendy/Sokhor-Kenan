import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMG, REASONS } from '../data/content';

export default function WhyUsSection({ t, lang }) {
  const L = lang === 'ar' ? 0 : 1;
  const ArrowIcon = L === 0 ? ArrowLeft : ArrowRight;
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="sk-why" className="sk-whyband mt-6">
      <img src={IMG.whyArch} alt="" aria-hidden="true" className="sk-whyimg" />

      <div className="sk-wrap relative flex flex-col gap-12">
        {/* Top 5-column Reasons Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.28fr)_repeat(4,minmax(0,1fr))] gap-7 items-start">
          <div className="reveal from-right sm:col-span-2 lg:col-span-1 flex flex-col gap-4 items-start">
            <p className="sk-kicker text-[15px]">{t.navWhy}</p>
            <h2 className="text-[clamp(30px,4vw,46px)] font-bold leading-tight">
              {t.whyTitle}
            </h2>
            <p className="text-[var(--muted)] text-[16px] max-w-[34ch]">{t.whySub}</p>
            <a href="#sk-contact" className="sk-btn mt-1">
              {t.quoteBtn}
              <ArrowIcon size={18} strokeWidth={2} />
            </a>
          </div>

          {REASONS.map((r, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIdx(i)}
              className={`reveal sk-wr text-start flex flex-col gap-3 items-start ps-5 py-1 bg-transparent border-y-0 border-e-0 cursor-pointer ${
                activeIdx === i ? 'opacity-100' : 'opacity-85 hover:opacity-100'
              }`}
              style={{
                borderInlineStartColor: activeIdx === i ? 'var(--brown)' : undefined,
                borderInlineStartWidth: activeIdx === i ? '2px' : undefined,
              }}
            >
              <span
                className="sk-wri"
                style={
                  activeIdx === i
                    ? { background: 'var(--brown)', color: 'var(--surface)' }
                    : undefined
                }
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={r.icon} />
                </svg>
              </span>
              <b className="sk-display text-[21px] leading-tight text-[var(--ink)]">
                {r.title[L]}
              </b>
              <p className="text-[14px] text-[var(--muted)] leading-relaxed">{r.text[L]}</p>
            </button>
          ))}
        </div>

        {/* Interactive Architectural Elevation Blueprint Preview */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-8 items-center rounded-[28px] bg-[#2a1d18] dark:bg-[#140d0a] text-[#f8f3ec] p-5 sm:p-8 border border-[#e2cfbb]/25 shadow-2xl">
          <div className="flex flex-col gap-2.5">
            {REASONS.map((r, i) => {
              const on = activeIdx === i;
              return (
                <button
                  key={i}
                  type="button"
                  aria-expanded={on}
                  onClick={() => setActiveIdx(i)}
                  className={`w-full text-start rounded-[20px] px-4 py-3.5 border transition-all duration-300 flex flex-col gap-2 ${
                    on
                      ? 'bg-[#e2cfbb] text-[#2a1d18] border-[#e2cfbb]'
                      : 'bg-transparent text-[#f8f3ec] border-[#e2cfbb]/25 hover:border-[#e2cfbb]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className="sk-display text-[30px] font-bold leading-none min-w-[42px]"
                      style={{
                        color: 'transparent',
                        WebkitTextStroke: '1.2px currentColor',
                      }}
                    >
                      0{i + 1}
                    </span>
                    <span className="sk-display text-[21px] font-semibold flex-1">
                      {r.title[L]}
                    </span>
                  </div>
                  {on && (
                    <p className="text-[14.5px] text-[#4a362e] ps-14 sk-fade-in">
                      {r.text[L]}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative border border-[#e2cfbb]/35 rounded-md p-2 pb-0 bg-[#fffdf9]/[0.03]">
            {/* Corner drafting ticks */}
            <span className="absolute -top-px -start-px w-4 h-4 border-t-2 border-s-2 border-[#e2cfbb]" />
            <span className="absolute -top-px -end-px w-4 h-4 border-t-2 border-e-2 border-[#e2cfbb]" />
            <span className="absolute -bottom-px -start-px w-4 h-4 border-b-2 border-s-2 border-[#e2cfbb]" />
            <span className="absolute -bottom-px -end-px w-4 h-4 border-b-2 border-e-2 border-[#e2cfbb]" />

            <svg viewBox="0 0 520 430" className="w-full h-auto block" aria-hidden="true">
              {/* Vertical drafting axes */}
              <line x1="260" y1="20" x2="260" y2="410" stroke="#e2cfbb" strokeOpacity="0.25" strokeDasharray="4 7" />
              <line x1="70" y1="20" x2="70" y2="410" stroke="#e2cfbb" strokeOpacity="0.18" strokeDasharray="4 7" />
              <line x1="450" y1="20" x2="450" y2="410" stroke="#e2cfbb" strokeOpacity="0.18" strokeDasharray="4 7" />

              {REASONS.map((r, i) => {
                const cy = 332 - i * 74;
                const dy = i > activeIdx ? -46 : 0;
                const on = activeIdx === i;
                return (
                  <g
                    key={i}
                    style={{
                      transform: `translateY(${dy}px)`,
                      transition: 'transform 0.65s cubic-bezier(.2,.8,.2,1)',
                      cursor: 'pointer',
                    }}
                    onClick={() => setActiveIdx(i)}
                  >
                    {/* Dimension leader */}
                    <line
                      x1="50"
                      y1={cy}
                      x2="110"
                      y2={cy}
                      stroke="#e2cfbb"
                      strokeOpacity={on ? 0.95 : 0.35}
                      strokeDasharray={on ? '5 5' : undefined}
                      className={on ? 'sk-bp-dash' : undefined}
                    />
                    <text
                      x="38"
                      y={cy + 5}
                      textAnchor="end"
                      fill="#e2cfbb"
                      fontSize="14"
                      fontWeight="600"
                      fontFamily="'El Messiri', serif"
                      opacity={on ? 1 : 0.5}
                    >
                      0{i + 1}
                    </text>

                    {/* Isometric Layer */}
                    <polygon
                      points={`260,${cy - 68} 400,${cy} 260,${cy + 68} 120,${cy}`}
                      fill={on ? '#e2cfbb' : '#3a2a23'}
                      stroke="#e2cfbb"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                      style={{ transition: 'fill 0.4s ease' }}
                    />
                    <polygon
                      points={`120,${cy} 260,${cy + 68} 260,${cy + 98} 120,${cy + 30}`}
                      fill={on ? '#cdb49c' : '#2c201b'}
                      stroke="#e2cfbb"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                      style={{ transition: 'fill 0.4s ease' }}
                    />
                    <polygon
                      points={`400,${cy} 260,${cy + 68} 260,${cy + 98} 400,${cy + 30}`}
                      fill={on ? '#b89a80' : '#221814'}
                      stroke="#e2cfbb"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                      style={{ transition: 'fill 0.4s ease' }}
                    />

                    {/* Icon on top plane */}
                    <g
                      transform={`matrix(.894,.447,-.894,.447,260,${cy - 2}) translate(-20,-20) scale(1.65)`}
                      fill="none"
                      stroke={on ? '#2a1d18' : '#e2cfbb'}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ transition: 'stroke 0.4s ease' }}
                    >
                      <path d={r.icon} />
                    </g>
                  </g>
                );
              })}
            </svg>

            <div className="grid grid-cols-[2fr_1fr_1fr] border-t border-[#e2cfbb]/35 -mx-2 text-[12.5px] text-[#e2cfbb]">
              <div className="px-3.5 py-2 font-semibold">{t.bpTitle}</div>
              <div className="px-3.5 py-2 border-s border-[#e2cfbb]/35">{t.city}</div>
              <div className="px-3.5 py-2 border-s border-[#e2cfbb]/35">{t.sheet}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
