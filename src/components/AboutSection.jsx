import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { IMG } from '../data/content';

function CountUp({ target }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        let start = null;
        const step = (ts) => {
          if (start === null) start = ts;
          const k = Math.min(1, (ts - start) / 1100);
          setVal(Math.round(target * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.disconnect();
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="sk-display text-[40px] sm:text-[44px] font-bold leading-none">
      {val}
    </span>
  );
}

export default function AboutSection({ t, lang, theme }) {
  const L = lang === 'ar' ? 0 : 1;
  const ArrowIcon = L === 0 ? ArrowLeft : ArrowRight;
  const logoSrc = theme === 'dark' ? IMG.logoDark : IMG.logoLight;

  const stats = [
    { value: 7, label: t.stat1 },
    { value: 55, label: t.stat2 },
    { value: 4, label: t.stat3 },
  ];

  return (
    <section id="sk-about" className="sk-wrap py-20 md:py-24 flex flex-col gap-5">
      <div className="reveal sk-abcard grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.35fr)_minmax(0,0.68fr)] items-stretch gap-2">
        <div className="sk-abimg relative min-h-[250px] lg:min-h-[320px] rounded-[18px] overflow-hidden">
          <img
            src={IMG.aboutShowroom}
            alt={t.brand}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="reveal from-right px-4 sm:px-8 py-5 flex flex-col gap-4 items-start justify-center">
          <p className="sk-kicker sk-kl text-[15px]">{t.navAbout}</p>
          <h2 className="text-[clamp(30px,4vw,46px)] font-bold leading-tight">
            {t.aboutTitle}
          </h2>
          <p className="text-[var(--muted)] text-[16px]">{t.about1}</p>
          <p className="text-[var(--muted)] text-[16px]">{t.about2}</p>
          <a href="#sk-products" className="sk-btn sk-btn-s mt-1">
            {t.browse}
            <ArrowIcon size={17} strokeWidth={2} />
          </a>
        </div>

        <div className="reveal from-left border-t lg:border-t-0 lg:border-s border-[var(--line)] flex flex-row lg:flex-col items-center justify-center gap-4 text-center p-5 mt-2 lg:mt-0">
          <img
            src={logoSrc}
            alt={t.brand}
            className="w-[76px] lg:w-[96px] h-auto object-contain sk-float"
          />
          <p className="sk-display text-[20px] lg:text-[22px] leading-snug text-[var(--brown)] font-semibold">
            {t.aboutTag}
          </p>
        </div>
      </div>

      <div className="reveal grid grid-cols-3 gap-3 sm:gap-4 mt-2">
        {stats.map((s, i) => (
          <div key={i} className="sk-stat flex flex-col gap-1.5">
            <CountUp target={s.value} />
            <p className="text-[13px] sm:text-[14.5px] text-[var(--muted)] font-medium">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
