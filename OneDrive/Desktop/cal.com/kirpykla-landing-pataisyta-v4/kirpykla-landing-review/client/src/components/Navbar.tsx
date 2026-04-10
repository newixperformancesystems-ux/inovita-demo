/*
 * DESIGN: Dark Luxury Barber — Navbar
 * Transparent on top, dark on scroll. Gold accent on active links.
 * Font: Jost 400/500, letter-spacing wide for nav items
 */

import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Pagrindinis', href: '#hero' },
  { label: 'Rezervacija', href: '#rezervacija' },
  { label: 'Paslaugos', href: '#paslaugos' },
  { label: 'Galerija', href: '#galerija' },
  { label: 'Kainos', href: '#kainos' },
  { label: 'Kontaktai', href: '#kontaktai' },
  { label: 'Atsiliepimai', href: '#atsiliepimai' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/5 py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNav('#hero')}
          className="font-display text-2xl font-light tracking-widest text-white hover:text-[#C9A96E] transition-colors duration-300"
        >
          STUDIO <span className="text-[#C9A96E]">NOIR</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className="text-xs font-medium tracking-[0.2em] uppercase text-white/70 hover:text-[#C9A96E] transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA button */}
        <button
          onClick={() => handleNav('#rezervacija')}
          className="hidden lg:block px-6 py-2.5 border border-[#C9A96E] text-[#C9A96E] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#C9A96E] hover:text-[#0D0D0D] transition-all duration-300"
        >
          Rezervuoti
        </button>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Meniu"
        >
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0D0D0D]/98 backdrop-blur-md border-t border-white/5 py-6">
          <nav className="container flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-left text-sm font-medium tracking-[0.15em] uppercase text-white/70 hover:text-[#C9A96E] transition-colors duration-300 py-2"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#rezervacija')}
              className="mt-2 px-6 py-3 border border-[#C9A96E] text-[#C9A96E] text-xs font-medium tracking-[0.2em] uppercase hover:bg-[#C9A96E] hover:text-[#0D0D0D] transition-all duration-300 text-center"
            >
              Rezervuoti vizitą
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
