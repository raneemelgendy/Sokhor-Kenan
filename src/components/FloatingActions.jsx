import React from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/content';

export default function FloatingActions({ t, scrolled, onGoTop }) {
  return (
    <>
      <button
        type="button"
        onClick={onGoTop}
        aria-label={t.up}
        className={`sk-up ${
          scrolled
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible translate-y-5'
        }`}
      >
        <ArrowUp size={22} strokeWidth={2.2} />
      </button>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.wa}
        className="sk-wa"
      >
        <MessageCircle size={28} strokeWidth={1.85} />
      </a>
    </>
  );
}
