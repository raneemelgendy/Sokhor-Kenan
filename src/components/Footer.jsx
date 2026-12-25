import React from 'react';
import { EMAIL, IMG, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/content';

export default function Footer({ t, nav }) {
  return (
    <footer className="sk-foot">
      <div className="sk-wrap reveal flex flex-col md:flex-row flex-wrap items-start justify-between gap-10">
        <a href="#sk-home" className="shrink-0" aria-label={t.brand}>
          <img
            src={IMG.logoFullDark}
            alt="صخور كنان — Sokhor Kenan"
            className="w-[132px] h-auto object-contain"
          />
        </a>

        <nav aria-label={t.navLabel} className="flex flex-col gap-1">
          {nav.map((item) => (
            <a key={item.id} href={item.href} className="text-[15.5px]">
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-1.5">
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            dir="ltr"
            className="text-[22px] font-semibold tracking-wide"
          >
            {PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className="text-[15.5px] opacity-95">
            {EMAIL}
          </a>
          <p className="text-[15px] opacity-90 pt-1">{t.address}</p>
        </div>

        <p className="md:self-end text-[14px] opacity-85">{t.rights}</p>
      </div>
    </footer>
  );
}
