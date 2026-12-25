import React from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { IMG } from '../data/content';

export default function Navbar({
  t,
  lang,
  theme,
  nav,
  activeSection,
  menuOpen,
  progress,
  onToggleLang,
  onToggleTheme,
  onToggleMenu,
  onCloseMenu,
}) {
  const logoSrc = theme === 'dark' ? IMG.logoDark : IMG.logoLight;

  return (
    <div className="sk-headbar">
      <header className="sk-wrap flex items-center gap-3 py-3">
        <a
          href="#sk-home"
          className="sk-logo flex items-center gap-2.5 shrink-0"
          aria-label={t.brand}
          onClick={onCloseMenu}
        >
          <img src={logoSrc} alt={t.brand} className="w-[42px] h-auto object-contain" />
          <span className="hidden md:inline sk-display text-[22px] font-bold tracking-tight">
            {t.brand}
          </span>
        </a>

        <nav className="sk-nav hidden md:flex items-center gap-7 mx-auto font-medium" aria-label={t.navLabel}>
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={activeSection === item.id ? 'true' : 'false'}
              className="text-[15.5px]"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 ms-auto md:ms-0">
          <button
            type="button"
            className="sk-ctl text-sm"
            onClick={onToggleLang}
            aria-label={t.langAria}
            title={t.langAria}
          >
            {t.langBtn}
          </button>

          <button
            type="button"
            className="sk-ctl"
            onClick={onToggleTheme}
            aria-label={t.themeAria}
            title={t.themeAria}
          >
            {theme === 'dark' ? <Sun size={19} strokeWidth={1.9} /> : <Moon size={19} strokeWidth={1.9} />}
          </button>

          <button
            type="button"
            className="sk-ctl md:hidden"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-label={t.menu}
          >
            {menuOpen ? <X size={20} strokeWidth={1.9} /> : <Menu size={20} strokeWidth={1.9} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          className="md:hidden flex flex-col px-5 pt-2 pb-4 border-t border-[var(--line)] bg-[var(--surface)] font-semibold sk-fade-in"
          aria-label={t.navLabel}
        >
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={onCloseMenu}
              className={`min-h-[46px] flex items-center border-b border-[var(--line)]/50 last:border-b-0 ${
                activeSection === item.id ? 'text-[var(--brown)]' : ''
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>
      )}

      <div className="absolute inset-x-0 -bottom-[3px] h-[3px] overflow-hidden" aria-hidden="true">
        <div
          className="sk-bar"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>
    </div>
  );
}
