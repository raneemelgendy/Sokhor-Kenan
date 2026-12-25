import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeBands from './components/MarqueeBands';
import ProductsSection from './components/ProductsSection';
import AboutSection from './components/AboutSection';
import WhyUsSection from './components/WhyUsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { COPY } from './data/content';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('sk-lang') || 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('sk-theme') || 'light';
    } catch {
      return 'light';
    }
  });

  const [activeCat, setActiveCat] = useState('cables');
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    section: '',
    msg: '',
  });

  const rootRef = useRef(null);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const t = COPY[lang];

  // Sync document root attributes for accessibility, RTL/LTR, and CSS theme variables
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('sk-lang', lang);
    } catch {}
  }, [lang, dir]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('sk-theme', theme);
    } catch {}
  }, [theme]);

  // Scroll progress bar, back-to-top visibility & active nav section tracking
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      setScrolled(y > 300);

      let current = 'home';
      ['products', 'about', 'why', 'contact'].forEach((id) => {
        const el = document.getElementById(`sk-${id}`);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.42) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !window.IntersectionObserver) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = root.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove('is-hidden');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add('is-hidden');
      }
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  const nav = [
    { id: 'home', name: t.navHome, href: '#sk-home' },
    { id: 'products', name: t.navProducts, href: '#sk-products' },
    { id: 'about', name: t.navAbout, href: '#sk-about' },
    { id: 'why', name: t.navWhy, href: '#sk-why' },
    { id: 'contact', name: t.navContact, href: '#sk-contact' },
  ];

  const handleSelectLayer = (catId) => {
    setActiveCat(catId);
    setQuery('');
  };

  const handleSelectCat = (catId) => {
    setActiveCat(catId);
    setQuery('');
  };

  const handleInquireProduct = (productName, catId) => {
    setForm((prev) => ({
      ...prev,
      section: catId,
      msg: t.prefillMsg(productName),
    }));
    const el = document.getElementById('sk-contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div ref={rootRef} className="sk" dir={dir} lang={lang} data-theme={theme}>
      <Navbar
        t={t}
        lang={lang}
        theme={theme}
        nav={nav}
        activeSection={activeSection}
        menuOpen={menuOpen}
        progress={progress}
        onToggleLang={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))}
        onToggleTheme={() => setTheme((m) => (m === 'dark' ? 'light' : 'dark'))}
        onToggleMenu={() => setMenuOpen((o) => !o)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      <HeroSection
        t={t}
        lang={lang}
        activeCat={activeCat}
        onSelectLayer={handleSelectLayer}
      />

      <MarqueeBands band1={t.band1} band2={t.band2} />

      <ProductsSection
        t={t}
        lang={lang}
        activeCat={activeCat}
        query={query}
        onSelectCat={handleSelectCat}
        onQueryChange={setQuery}
        onInquireProduct={handleInquireProduct}
      />

      <AboutSection t={t} lang={lang} theme={theme} />

      <WhyUsSection t={t} lang={lang} />

      <ContactSection
        t={t}
        lang={lang}
        form={form}
        onFormChange={handleFormChange}
      />

      <Footer t={t} nav={nav} />

      <FloatingActions
        t={t}
        scrolled={scrolled}
        onGoTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      />
    </div>
  );
}
