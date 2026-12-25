import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';
import { CATEGORIES, EMAIL, IMG, MAPS_URL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/content';

export default function ContactSection({ t, lang, form, onFormChange }) {
  const L = lang === 'ar' ? 0 : 1;
  const [tried, setTried] = useState(false);

  const chosenCat = CATEGORIES.find((c) => c.id === form.section);
  const valid = Boolean(form.name.trim() && form.msg.trim());

  const lines = [t.greet, `${t.fName.replace(' *', '')}: ${form.name}`];
  if (form.phone) lines.push(`${t.fPhone}: ${form.phone}`);
  if (form.email) lines.push(`${t.fEmail}: ${form.email}`);
  if (chosenCat) lines.push(`${t.fSection}: ${chosenCat.n[L]}`);
  lines.push(`${t.fMsg.replace(' *', '')}: ${form.msg}`);
  const body = lines.join('\n');

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;

  const handleCheck = (e) => {
    if (!valid) {
      e.preventDefault();
      setTried(true);
    }
  };

  return (
    <section id="sk-contact" className="sk-formsec">
      {/* Subtle architectural logo watermarks */}
      <img
        src={IMG.logoDark}
        alt=""
        aria-hidden="true"
        className="absolute pointer-events-none w-[min(620px,80vw)] -start-[8%] -top-[6%] opacity-[0.06] sk-float-slow"
      />
      <img
        src={IMG.logoDark}
        alt=""
        aria-hidden="true"
        className="absolute pointer-events-none w-[240px] -end-10 -bottom-12 opacity-[0.05] sk-float-rev"
      />

      <div className="sk-wrap relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] gap-10 lg:gap-12 items-center">
        <div className="reveal from-right flex flex-col gap-5">
          <h2 className="text-[clamp(32px,4.4vw,52px)] font-bold leading-tight">
            {t.quoteTitle}
          </h2>
          <p className="text-[#e2cfbb] text-[18px] max-w-[42ch]">{t.quoteSub}</p>

          <div className="flex flex-col gap-3 items-start pt-2">
            <a className="sk-contactline" href={`tel:+${WHATSAPP_NUMBER}`}>
              <span className="icon-box">
                <Phone size={20} strokeWidth={1.7} />
              </span>
              <b dir="ltr" className="text-[17px]">
                {PHONE_DISPLAY}
              </b>
            </a>

            <a className="sk-contactline" href={`mailto:${EMAIL}`}>
              <span className="icon-box">
                <Mail size={20} strokeWidth={1.7} />
              </span>
              <span className="text-[16px] break-all">{EMAIL}</span>
            </a>

            <a
              className="sk-contactline"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="icon-box">
                <MapPin size={20} strokeWidth={1.7} />
              </span>
              <span className="text-[16px]">{t.address}</span>
            </a>
          </div>
        </div>

        <div className="reveal from-left sk-glass grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-[14px] text-[#e2cfbb]">
            <span>{t.fName}</span>
            <input
              className="sk-field"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => onFormChange('name', e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-[14px] text-[#e2cfbb]">
            <span>{t.fPhone}</span>
            <input
              className="sk-field"
              type="tel"
              autoComplete="tel"
              dir="ltr"
              value={form.phone}
              onChange={(e) => onFormChange('phone', e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-[14px] text-[#e2cfbb]">
            <span>{t.fEmail}</span>
            <input
              className="sk-field"
              type="email"
              autoComplete="email"
              dir="ltr"
              value={form.email}
              onChange={(e) => onFormChange('email', e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-[14px] text-[#e2cfbb]">
            <span>{t.fSection}</span>
            <select
              className="sk-field"
              value={form.section}
              onChange={(e) => onFormChange('section', e.target.value)}
            >
              <option value="">{t.fAny}</option>
              {[...CATEGORIES].reverse().map((c) => (
                <option key={c.id} value={c.id}>
                  {c.n[L]}
                </option>
              ))}
            </select>
          </label>

          <label className="sm:col-span-2 flex flex-col gap-1.5 text-[14px] text-[#e2cfbb]">
            <span>{t.fMsg}</span>
            <textarea
              className="sk-field resize-y"
              rows={4}
              value={form.msg}
              onChange={(e) => onFormChange('msg', e.target.value)}
              placeholder={t.fMsgPh}
            />
          </label>

          {tried && !valid && (
            <p className="sm:col-span-2 text-[#ffd3c4] font-semibold text-sm" role="alert">
              {t.error}
            </p>
          )}

          <div className="sm:col-span-2 flex flex-wrap gap-3 pt-1">
            <a
              href={waHref}
              onClick={handleCheck}
              target="_blank"
              rel="noopener noreferrer"
              className="sk-btn sk-btn-s"
              style={{ background: '#1f7a55', color: '#ffffff' }}
            >
              <MessageCircle size={17} />
              <span>{t.sendWa}</span>
            </a>

            <a
              href={mailHref}
              onClick={handleCheck}
              className="sk-btn sk-btn-s"
              style={{ background: '#e2cfbb', color: '#2a1d18' }}
            >
              <Send size={16} />
              <span>{t.sendMail}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
